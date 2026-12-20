/**
 * Browser-safe audio capture, WAV encoding, silence trimming, and hotkey helpers.
 */

export const TARGET_SAMPLE_RATE = 16000

/**
 * Encode mono floating-point PCM samples as canonical 16 kHz PCM16 WAV bytes.
 * @param {Float32Array} samples
 * @returns {Uint8Array}
 */
export function encodeWave(samples) {
  const bytes = new Uint8Array(44 + samples.length * 2)
  const view = new DataView(bytes.buffer)
  const writeAscii = (at, text) => {
    for (let i = 0; i < text.length; i++) bytes[at + i] = text.charCodeAt(i)
  }
  writeAscii(0, 'RIFF')
  view.setUint32(4, bytes.length - 8, true)
  writeAscii(8, 'WAVE')
  writeAscii(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, TARGET_SAMPLE_RATE, true)
  view.setUint32(28, TARGET_SAMPLE_RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeAscii(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]))
    view.setInt16(44 + i * 2, Math.round(clamped * (clamped < 0 ? 32768 : 32767)), true)
  }
  return bytes
}

/**
 * Encode bytes into base64 without a data URL prefix.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
export function audioBase64(bytes) {
  let text = ''
  for (let i = 0; i < bytes.length; i += 8192) {
    text += String.fromCharCode(...bytes.subarray(i, i + 8192))
  }
  return btoa(text)
}

/**
 * Trim leading and trailing low-energy silence while preserving a short padding margin.
 * @param {Float32Array} samples
 * @param {number} [sampleRate]
 * @param {number} [threshold]
 * @returns {Float32Array}
 */
export function trimSilence(samples, sampleRate = TARGET_SAMPLE_RATE, threshold = 0.008) {
  if (!samples || samples.length === 0) return samples
  let start = 0
  let end = samples.length - 1
  while (start < end && Math.abs(samples[start]) < threshold) start++
  while (end > start && Math.abs(samples[end]) < threshold) end--
  if (start >= end) {
    // Pure silence: return empty slice so callers skip uploading minutes of zeros.
    return new Float32Array(0)
  }
  const margin = Math.floor(sampleRate * 0.15)
  const paddedStart = Math.max(0, start - margin)
  const paddedEnd = Math.min(samples.length, end + margin + 1)
  return samples.subarray(paddedStart, paddedEnd)
}

/**
 * Slice the trailing characters of the active composer draft for continuation context.
 * @param {string} draft
 * @param {number} [maxChars]
 * @returns {string}
 */
export function sliceDraftTail(draft, maxChars = 300) {
  if (typeof draft !== 'string') return ''
  const trimmed = draft.trimEnd()
  if (trimmed.length <= maxChars) return trimmed
  return trimmed.slice(trimmed.length - maxChars)
}

/**
 * Detect the Alt+Space voice toggle shortcut without intercepting IME or other chords.
 * @param {{ key?: string, code?: string, altKey?: boolean, ctrlKey?: boolean, metaKey?: boolean, shiftKey?: boolean, repeat?: boolean, isComposing?: boolean }} event
 * @returns {boolean}
 */
export function shouldTriggerHotkey(event) {
  if (!event || event.repeat || event.isComposing) return false
  if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false
  return event.code === 'Space' || event.key === ' '
}

/**
 * Capture error whose kind is localized by the UI.
 */
export class RecordingError extends Error {
  constructor(kind) {
    super(kind)
    this.name = 'RecordingError'
    this.kind = kind
  }
}

/**
 * Single microphone recording lifecycle with clean abort/disposal.
 */
export class Recording {
  constructor(onDispose = () => {}) {
    this.onDispose = onDispose
    this.stream = undefined
    this.recorder = undefined
    this.context = undefined
    this.analyser = undefined
    this.samples = new Float32Array(256)
    this.chunks = []
    this.aborted = false
    this.disposal = undefined
    this.abortController = new AbortController()
  }

  async start(onError) {
    const devices = navigator?.mediaDevices
    if (!devices || typeof devices.getUserMedia !== 'function' || typeof MediaRecorder === 'undefined') {
      throw new RecordingError('unavailable')
    }
    let stream
    try {
      stream = await devices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
        video: false,
      })
    } catch (error) {
      if (error && (error.name === 'NotAllowedError' || error.name === 'SecurityError')) {
        throw new RecordingError('permission')
      }
      if (error && (error.name === 'NotFoundError' || error.name === 'OverconstrainedError')) {
        throw new RecordingError('deviceMissing')
      }
      throw error
    }
    if (this.aborted) {
      stream.getTracks().forEach((t) => t.stop())
      throw new RecordingError('cancelled')
    }
    this.stream = stream
    try {
      this.context = new AudioContext()
      if (this.context.state === 'suspended' && typeof this.context.resume === 'function') {
        await this.context.resume().catch(() => {})
      }
      this.analyser = this.context.createAnalyser()
      this.analyser.fftSize = this.samples.length
      this.context.createMediaStreamSource(stream).connect(this.analyser)
      for (const track of stream.getTracks()) {
        track.addEventListener('ended', () => {
          if (this.aborted) return
          void this.dispose().catch(() => {})
          onError?.(new RecordingError('interrupted'))
        }, { signal: this.abortController.signal })
      }
      this.recorder = new MediaRecorder(stream)
      this.recorder.ondataavailable = (event) => {
        if (!this.aborted && event.data && event.data.size > 0) this.chunks.push(event.data)
      }
      this.recorder.onerror = () => {
        if (this.aborted) return
        void this.dispose().catch(() => {})
        onError?.(new RecordingError('interrupted'))
      }
      this.recorder.start()
    } catch (error) {
      await this.dispose()
      throw error
    }
  }

  amplitude() {
    if (!this.analyser) return 0
    this.analyser.getFloatTimeDomainData(this.samples)
    let sum = 0
    for (let i = 0; i < this.samples.length; i++) sum += this.samples[i] * this.samples[i]
    return Math.sqrt(sum / this.samples.length)
  }

  async stop(maxDurationSeconds = 120) {
    const recorder = this.recorder
    const context = this.context
    if (!recorder || !context || recorder.state !== 'recording') {
      await this.dispose()
      throw new RecordingError('empty')
    }
    try {
      await new Promise((resolve, reject) => {
        recorder.onstop = () => resolve()
        recorder.onerror = () => reject(new RecordingError('empty'))
        recorder.stop()
      })
      this.stream?.getTracks().forEach((t) => t.stop())
      if (this.aborted) throw new RecordingError('cancelled')
      const blob = new Blob(this.chunks, { type: recorder.mimeType })
      if (blob.size === 0) throw new RecordingError('empty')
      const decoded = await context.decodeAudioData(await blob.arrayBuffer())
      if (this.aborted) throw new RecordingError('cancelled')
      const duration = Math.min(decoded.duration, maxDurationSeconds)
      const frameCount = Math.max(1, Math.floor(duration * TARGET_SAMPLE_RATE))
      const offline = new OfflineAudioContext(1, frameCount, TARGET_SAMPLE_RATE)
      const source = offline.createBufferSource()
      source.buffer = decoded
      source.connect(offline.destination)
      source.start()
      const resampled = await offline.startRendering()
      if (this.aborted) throw new RecordingError('cancelled')
      const trimmed = trimSilence(resampled.getChannelData(0), TARGET_SAMPLE_RATE)
      if (trimmed.length === 0) throw new RecordingError('empty')
      return encodeWave(trimmed)
    } finally {
      await this.dispose()
    }
  }

  dispose() {
    if (!this.disposal) {
      this.disposal = this.release()
    }
    return this.disposal
  }

  async release() {
    this.aborted = true
    this.abortController.abort()
    if (this.recorder && this.recorder.state === 'recording') {
      try { this.recorder.stop() } catch { /* already stopping */ }
    }
    this.stream?.getTracks().forEach((t) => t.stop())
    this.stream = undefined
    const context = this.context
    this.context = undefined
    this.analyser = undefined
    this.chunks = []
    try {
      if (context && context.state !== 'closed') await context.close()
    } finally {
      this.onDispose()
    }
  }
}
