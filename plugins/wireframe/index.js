// Package entry for the host half of vt-wireframe v2.
export {
  apply,
  inject,
  TOOL_NAMES,
  SKILL_NAME,
  createWireframeStore,
  createEventBus,
  createCanvasTools,
  defaultStateDir,
  HttpError,
  InputError,
} from './src/host/index.js'
