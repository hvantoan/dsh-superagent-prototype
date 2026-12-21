/**
 * Canonical 16 kHz mono PCM16 WAV validation and single-Buffer multipart encoding.
 *
 * Multipart bodies are serialized synchronously into a Buffer instead of using
 * streaming FormData to avoid undici unhandled rejections on early abort.
 */
import { randomBytes } from 'node:crypto'

export const EXPECTED_SAMPLE_RATE = 16000
export const EXPECTED_CHANNELS = 1
export const EXPECTED_BITS_PER_SAMPLE = 16
export const DEFAULT_MAX_AUDIO_BYTES = 8 * 1024 * 1024
export const DEFAULT_MAX_DURATION_SECONDS = 120

export class AudioValidationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'AudioValidationError'
    this.status = 400
  }
}

/**
 * Decode canonical base64 audio bytes with an upper byte limit.
 * @param {string} encoded
 * @param {number} [maxAudioBytes]
 * @returns {Buffer}
 */
export function decodeBase64Audio(encoded, maxAudioBytes = DEFAULT_MAX_AUDIO_BYTES) {
  if (typeof encoded !== 'string' || encoded.length === 0) {
    throw new AudioValidationError('audioBase64 is required')
  }
  if (/[\s]/.test(encoded)) {
    throw new AudioValidationError('audioBase64 must not contain whitespace')
  }
  const maxEncodedLen = Math.ceil(maxAudioBytes / 3) * 4
  if (encoded.length > maxEncodedLen) {
    throw new AudioValidationError(`Audio exceeds max size of ${maxAudioBytes} bytes`)
  }
  const buffer = Buffer.from(encoded, 'base64')
  if (buffer.length === 0) {
    throw new AudioValidationError('Audio payload is empty')
  }
  if (buffer.toString('base64') !== encoded) {
    throw new AudioValidationError('Audio must use canonical base64 encoding')
  }
  if (buffer.length > maxAudioBytes) {
    throw new AudioValidationError(`Audio exceeds max size of ${maxAudioBytes} bytes`)
  }
  return buffer
}

/**
 * Validate a canonical 16 kHz mono PCM16 WAV buffer.
 * @param {Uint8Array | Buffer} input
 * @param {number} [maxDurationSeconds]
 * @returns {{ durationSeconds: number, byteLength: number, sampleRate: number, channels: number, bitsPerSample: number }}
 */
export function validateWave(input, maxDurationSeconds = DEFAULT_MAX_DURATION_SECONDS) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input.buffer, input.byteOffset, input.byteLength)
  if (buf.length < 44) {
    throw new AudioValidationError('WAV buffer is too short')
  }
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new AudioValidationError('Invalid RIFF/WAVE header')
  }
  const riffSize = buf.readUInt32LE(4)
  if (riffSize + 8 > buf.length) {
    throw new AudioValidationError('WAV RIFF chunk size exceeds buffer length')
  }
  const riffEnd = riffSize + 8

  let offset = 12
  let format = null
  let dataSize = null

  while (offset + 8 <= riffEnd) {
    const chunkId = buf.toString('ascii', offset, offset + 4)
    const chunkSize = buf.readUInt32LE(offset + 4)
    const chunkDataStart = offset + 8
    const chunkDataEnd = chunkDataStart + chunkSize
    if (chunkDataEnd > riffEnd) {
      throw new AudioValidationError(`WAV chunk "${chunkId}" exceeds RIFF boundary`)
    }
    if (chunkId === 'fmt ') {
      if (format !== null) throw new AudioValidationError('WAV contains duplicate fmt chunk')
      if (chunkSize < 16) {
        throw new AudioValidationError('WAV fmt chunk is too short')
      }
      const audioFormat = buf.readUInt16LE(chunkDataStart)
      const channels = buf.readUInt16LE(chunkDataStart + 2)
      const sampleRate = buf.readUInt32LE(chunkDataStart + 4)
      const byteRate = buf.readUInt32LE(chunkDataStart + 8)
      const blockAlign = buf.readUInt16LE(chunkDataStart + 12)
      const bitsPerSample = buf.readUInt16LE(chunkDataStart + 14)
      if (audioFormat !== 1) throw new AudioValidationError('WAV must use PCM format (1)')
      if (channels !== EXPECTED_CHANNELS) throw new AudioValidationError(`WAV must be mono (${EXPECTED_CHANNELS} channel)`)
      if (sampleRate !== EXPECTED_SAMPLE_RATE) throw new AudioValidationError(`WAV must use ${EXPECTED_SAMPLE_RATE} Hz sample rate`)
      if (bitsPerSample !== EXPECTED_BITS_PER_SAMPLE) throw new AudioValidationError(`WAV must use ${EXPECTED_BITS_PER_SAMPLE}-bit PCM`)
      const expectedBlockAlign = channels * (bitsPerSample / 8)
      const expectedByteRate = sampleRate * expectedBlockAlign
      if (blockAlign !== expectedBlockAlign || byteRate !== expectedByteRate) {
        throw new AudioValidationError('WAV byteRate or blockAlign is inconsistent')
      }
      format = { channels, sampleRate, bitsPerSample, blockAlign, byteRate }
    } else if (chunkId === 'data') {
      if (dataSize !== null) throw new AudioValidationError('WAV contains duplicate data chunk')
      dataSize = chunkSize
    }
    // Chunks are padded to an even byte boundary per RIFF spec.
    offset = chunkDataEnd + (chunkSize & 1)
  }

  if (!format) throw new AudioValidationError('WAV missing fmt chunk')
  if (dataSize === null) throw new AudioValidationError('WAV missing data chunk')
  if (dataSize === 0) throw new AudioValidationError('WAV contains no audio samples')
  if (dataSize % format.blockAlign !== 0) {
    throw new AudioValidationError('WAV data chunk length is misaligned for PCM16')
  }

  const durationSeconds = dataSize / format.byteRate
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    throw new AudioValidationError('WAV duration is invalid')
  }
  if (durationSeconds > maxDurationSeconds) {
    throw new AudioValidationError(`Audio duration ${durationSeconds.toFixed(1)}s exceeds limit of ${maxDurationSeconds}s`)
  }
  return {
    durationSeconds,
    byteLength: buf.length,
    sampleRate: format.sampleRate,
    channels: format.channels,
    bitsPerSample: format.bitsPerSample,
  }
}

function escapeHeaderValue(value) {
  return String(value).replace(/["\\\r\n\0]/g, '')
}

/**
 * Build a complete multipart/form-data body synchronously into one Buffer.
 * @param {Record<string, string | number | undefined | null>} fields
 * @param {{ fieldName: string, filename: string, contentType: string, data: Uint8Array | Buffer }} file
 * @returns {{ body: Buffer, contentType: string }}
 */
export function buildMultipartFormData(fields, file) {
  const boundary = `----dsh-voice-${randomBytes(12).toString('hex')}`
  const parts = []

  for (const [key, value] of Object.entries(fields || {})) {
    if (value === undefined || value === null || value === '') continue
    const safeKey = escapeHeaderValue(key)
    parts.push(
      Buffer.from(
        `--${boundary}\r\n` +
        `Content-Disposition: form-data; name="${safeKey}"\r\n\r\n` +
        `${String(value)}\r\n`,
        'utf8',
      ),
    )
  }

  if (file) {
    const safeField = escapeHeaderValue(file.fieldName)
    const safeFilename = escapeHeaderValue(file.filename)
    const safeType = escapeHeaderValue(file.contentType)
    const fileBuf = Buffer.isBuffer(file.data)
      ? file.data
      : Buffer.from(file.data.buffer, file.data.byteOffset, file.data.byteLength)
    parts.push(
      Buffer.from(
        `--${boundary}\r\n` +
        `Content-Disposition: form-data; name="${safeField}"; filename="${safeFilename}"\r\n` +
        `Content-Type: ${safeType}\r\n\r\n`,
        'utf8',
      ),
    )
    parts.push(fileBuf)
    parts.push(Buffer.from('\r\n', 'utf8'))
  }

  parts.push(Buffer.from(`--${boundary}--\r\n`, 'utf8'))
  return {
    body: Buffer.concat(parts),
    contentType: `multipart/form-data; boundary=${boundary}`,
  }
}
