/** Right-sidebar viewer for a local site, streamed from agent-browser. */
import { useCallback, useEffect, useRef, useState } from 'react'
import { keyboardMessages, mouseMessage, pointerPosition, wheelMessage, insertTextMessage } from './input.js'

const PACKAGE_ID = '@local/dsh-agent-browser-sidebar'
const KIND = 'agent-browser'
const CONTENT_ID = 'sidebar://agent-browser'
const NAMESPACE = 'agentBrowserSidebar'
const API = '/agent-browser-sidebar/api'
const PENDING = '/agent-browser-sidebar/pending'
const CONTROL = '/agent-browser-sidebar/control'
const STREAM = '/agent-browser-sidebar/stream'
const MAX_CONSOLE_ENTRIES = 100
const VIEWPORT_PRESETS = [
  { id: 'desktop', width: 1280, height: 800 },
  { id: 'tablet', width: 768, height: 1024 },
  { id: 'mobile', width: 390, height: 844 },
]
const MIN_VIEWPORT = { width: 240, height: 240 }
const MAX_VIEWPORT = { width: 3840, height: 2400 }
const QUICK_URLS = ['localhost:3000', 'localhost:5173', 'localhost:8080']
const THEME_KEY = 'dsh.agentBrowserSidebar.theme'
const THEMES = ['auto', 'graphite', 'paper']

export const inject = ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs']

const EN = {
  'type.label': 'Local web',
  'guide.title': 'Local web',
  'guide.description': 'Open a local site in a separate browser profile, streamed live',
  'size.preset': 'Viewport preset',
  'size.desktop': 'Desktop',
  'size.tablet': 'Tablet',
  'size.mobile': 'Mobile',
  'size.custom': 'Custom',
  'size.width': 'Viewport width',
  'size.height': 'Viewport height',
  'size.apply': 'Apply',
  'size.invalid': 'Width must be 240–3840 and height 240–2400.',
  'address.label': 'Address',
  'address.placeholder': 'localhost:3000',
  back: 'Back',
  forward: 'Forward',
  reload: 'Reload',
  go: 'Go',
  opening: 'Opening…',
  connecting: 'Connecting…',
  start: 'Enter a local site address to start',
  'empty.title': 'Local web preview',
  'empty.subtitle': 'Enter a local address or wait for agent',
  'status.live': 'Live',
  'status.esc': 'Esc to exit',
  'status.idle': 'Idle',
  'status.waiting': 'Waiting for URL',
  'theme.label': 'Theme',
  'theme.auto': 'Auto',
  'theme.graphite': 'Graphite',
  'theme.paper': 'Paper',
  'error.dismiss': 'Dismiss',
  'console.toggle': 'Console',
  'console.clear': 'Clear',
  'console.empty': 'No console messages yet',
  'control.agent': 'Agent',
  'control.manual': 'Manual control',
  'control.takeover': 'Take over',
  'control.handback': 'Hand back',
  'tabs.list': 'Browser tabs',
  'tabs.new': 'New tab',
  'tabs.close': 'Close tab',
  'tabs.untitled': 'Untitled',
  'viewport.label': 'Browser viewport',
  'viewport.hint': 'Click the view to control the page. Press Esc to leave the view.',
  'stream.lost': 'The live stream disconnected. Press Reload to reconnect.',
  'error.generic': 'Something went wrong',
}

const VI = {
  'type.label': 'Web local',
  'guide.title': 'Web local',
  'guide.description': 'Mở website local bằng profile trình duyệt riêng, stream trực tiếp',
  'size.preset': 'Kích thước khung xem',
  'size.desktop': 'Máy tính',
  'size.tablet': 'Máy tính bảng',
  'size.mobile': 'Điện thoại',
  'size.custom': 'Tùy chỉnh',
  'size.width': 'Chiều rộng khung xem',
  'size.height': 'Chiều cao khung xem',
  'size.apply': 'Áp dụng',
  'size.invalid': 'Chiều rộng phải từ 240–3840 và chiều cao từ 240–2400.',
  'address.label': 'Địa chỉ',
  'address.placeholder': 'localhost:3000',
  back: 'Quay lại',
  forward: 'Tiến tới',
  reload: 'Tải lại',
  go: 'Mở',
  opening: 'Đang mở…',
  connecting: 'Đang kết nối…',
  start: 'Nhập địa chỉ website local để bắt đầu',
  'empty.title': 'Xem trước web local',
  'empty.subtitle': 'Nhập địa chỉ local hoặc chờ agent mở',
  'status.live': 'Trực tiếp',
  'status.esc': 'Esc để thoát',
  'status.idle': 'Chờ',
  'status.waiting': 'Chưa mở URL',
  'theme.label': 'Giao diện',
  'theme.auto': 'Tự động',
  'theme.graphite': 'Graphite',
  'theme.paper': 'Paper',
  'error.dismiss': 'Đóng',
  'console.toggle': 'Console',
  'console.clear': 'Xóa',
  'console.empty': 'Chưa có log console',
  'control.agent': 'Agent',
  'control.manual': 'Đang điều khiển',
  'control.takeover': 'Chiếm quyền',
  'control.handback': 'Trả cho agent',
  'tabs.list': 'Các tab trình duyệt',
  'tabs.new': 'Tab mới',
  'tabs.close': 'Đóng tab',
  'tabs.untitled': 'Chưa đặt tên',
  'viewport.label': 'Khung xem trình duyệt',
  'viewport.hint': 'Click vào khung để điều khiển trang. Nhấn Esc để rời khỏi khung.',
  'stream.lost': 'Mất kết nối stream. Nhấn Tải lại để kết nối lại.',
  'error.generic': 'Có lỗi xảy ra',
}

const CSS = `
.abs-root {
  --abs-bg: var(--dsw-alias-bg-base);
  --abs-stage: color-mix(in srgb, var(--dsw-alias-bg-base) 94%, #000);
  --abs-surface: var(--dsw-alias-bg-layer-1);
  --abs-surface-hover: var(--dsw-alias-interactive-bg-hover);
  --abs-surface-active: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-layer-2));
  --abs-popover-bg: var(--dsw-alias-bg-layer-1);
  --abs-border: var(--dsw-alias-border-l3);
  --abs-border-strong: var(--dsw-alias-border-l2);
  --abs-text: var(--dsw-alias-label-primary);
  --abs-text-muted: var(--dsw-alias-label-secondary);
  --abs-text-subtle: var(--dsw-alias-label-tertiary);
  --abs-text-disabled: var(--dsw-alias-label-quaternary);
  --abs-accent: var(--dsw-alias-state-business-primary);
  --abs-live: var(--dsw-alias-state-success-primary);
  --abs-warn: var(--dsw-alias-state-warn-primary);
  --abs-error: var(--dsw-alias-state-error-primary);
  --abs-shadow: var(--dsw-elevation-soft, 0 8px 24px rgba(0, 0, 0, 0.22));
  --abs-radius: var(--dsw-radius-sm, 6px);
  --abs-radius-frame: 8px;
  --abs-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: var(--abs-bg);
  color: var(--abs-text);
  font: var(--dsw-font-xxs-12);
}
.abs-root[data-abs-theme="graphite"] {
  --abs-bg: #16181C;
  --abs-stage: #111316;
  --abs-surface: #1E2127;
  --abs-surface-hover: #252931;
  --abs-surface-active: #2A2F38;
  --abs-popover-bg: #1E2127;
  --abs-border: rgba(255, 255, 255, 0.07);
  --abs-border-strong: rgba(255, 255, 255, 0.12);
  --abs-text: #E4E6EB;
  --abs-text-muted: #8E95A2;
  --abs-text-subtle: #6B7280;
  --abs-text-disabled: rgba(228, 230, 235, 0.28);
  --abs-accent: #6E8BFF;
  --abs-live: #4CAF7D;
  --abs-warn: #D4A054;
  --abs-error: #E06C75;
  --abs-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
}
.abs-root[data-abs-theme="paper"] {
  --abs-bg: #F8F8F6;
  --abs-stage: #EFEFEC;
  --abs-surface: #F1F1EE;
  --abs-surface-hover: #E7E7E2;
  --abs-surface-active: #DFDFDA;
  --abs-popover-bg: #FAF9F7;
  --abs-border: rgba(20, 22, 26, 0.08);
  --abs-border-strong: rgba(20, 22, 26, 0.14);
  --abs-text: #1C1E21;
  --abs-text-muted: #636973;
  --abs-text-subtle: #7A808B;
  --abs-text-disabled: rgba(28, 30, 33, 0.30);
  --abs-accent: #4B6BDB;
  --abs-live: #2E8B57;
  --abs-warn: #B87D29;
  --abs-error: #C84B52;
  --abs-shadow: 0 8px 24px rgba(20, 22, 26, 0.10);
}
.abs-header {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 38px;
  padding: 0 8px;
  border-bottom: 0.5px solid var(--abs-border);
  background: var(--abs-bg);
  flex: none;
}
.abs-nav {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  flex: none;
}
.abs-tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: var(--abs-radius);
  background: transparent;
  color: var(--abs-text-muted);
  cursor: pointer;
}
.abs-tool:hover:not(:disabled) { background: var(--abs-surface-hover); color: var(--abs-text); }
.abs-tool:disabled { color: var(--abs-text-disabled); cursor: default; }
.abs-tool:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
.abs-url-form {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 4px 0 8px;
  border: 0.5px solid var(--abs-border);
  border-radius: var(--abs-radius);
  background: var(--abs-surface);
}
.abs-url-form:focus-within { border-color: var(--abs-accent); }
.abs-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--abs-text-disabled);
}
.abs-dot-live { background: var(--abs-live); }
.abs-dot-warn { background: var(--abs-warn); }
.abs-dot-agent { background: var(--abs-accent); }
.abs-dot-idle { background: var(--abs-text-disabled); }
.abs-address {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--abs-text);
  font-family: var(--abs-mono);
  font-size: 11.5px;
  outline: none;
}
.abs-address::placeholder { color: var(--abs-text-subtle); }
.abs-go-inline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--abs-text-muted);
  cursor: pointer;
}
.abs-go-inline:hover:not(:disabled) { background: var(--abs-surface-hover); color: var(--abs-text); }
.abs-go-inline:disabled { color: var(--abs-text-disabled); cursor: default; }
.abs-go-inline:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
.abs-viewport-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 26px;
  padding: 0 7px;
  border: 0.5px solid var(--abs-border);
  border-radius: var(--abs-radius);
  background: transparent;
  color: var(--abs-text-muted);
  font-family: var(--abs-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.abs-viewport-btn:hover { background: var(--abs-surface-hover); color: var(--abs-text); }
.abs-viewport-btn[aria-expanded="true"] {
  background: var(--abs-surface);
  border-color: var(--abs-accent);
  color: var(--abs-text);
}
.abs-viewport-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
.abs-popover {
  position: absolute;
  top: calc(100% + 5px);
  right: 8px;
  z-index: 20;
  width: 226px;
  padding: 10px;
  border-radius: 8px;
  border: 0.5px solid var(--abs-border-strong);
  background: var(--abs-popover-bg);
  box-shadow: var(--abs-shadow);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.abs-segmented {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  border: 0.5px solid var(--abs-border);
  background: var(--abs-bg);
}
.abs-seg-btn {
  height: 24px;
  padding: 0 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--abs-text-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.abs-seg-btn:hover:not(:disabled) { color: var(--abs-text); }
.abs-seg-btn[aria-pressed="true"] {
  background: var(--abs-surface-active);
  color: var(--abs-text);
}
.abs-seg-btn:disabled { color: var(--abs-text-disabled); cursor: default; }
.abs-seg-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
.abs-size-form {
  display: flex;
  align-items: center;
  gap: 5px;
}
.abs-size {
  flex: none;
  width: 56px;
  height: 26px;
  padding: 0 6px;
  border: 0.5px solid var(--abs-border);
  border-radius: var(--abs-radius);
  background: var(--abs-bg);
  color: var(--abs-text);
  font-family: var(--abs-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  text-align: center;
  outline: none;
}
.abs-size:focus-visible { border-color: var(--abs-accent); }
.abs-size:disabled { color: var(--abs-text-disabled); cursor: default; }
.abs-times { flex: none; color: var(--abs-text-subtle); font-size: 11px; }
.abs-apply {
  flex: 1;
  min-width: 0;
  height: 26px;
  padding: 0 8px;
  border: 0.5px solid var(--abs-border);
  border-radius: var(--abs-radius);
  background: var(--abs-surface-hover);
  color: var(--abs-text);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.abs-apply:hover:not(:disabled) { background: var(--abs-surface-active); border-color: var(--abs-border-strong); }
.abs-apply:disabled { color: var(--abs-text-disabled); background: transparent; cursor: default; }
.abs-apply:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
.abs-popover-divider {
  height: 0.5px;
  background: var(--abs-border);
}
.abs-theme-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.abs-theme-label {
  color: var(--abs-text-subtle);
  font-size: 10.5px;
  letter-spacing: 0.02em;
}
.abs-viewport {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  overflow: hidden;
  background: var(--abs-stage);
}
.abs-canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  background: #fff;
  border-radius: var(--abs-radius-frame);
  box-shadow: 0 0 0 0.5px var(--abs-border-strong), 0 2px 12px rgba(0, 0, 0, 0.14);
  outline: none;
  cursor: default;
}
.abs-canvas:focus-visible {
  box-shadow: 0 0 0 1px var(--abs-accent), 0 2px 12px rgba(0, 0, 0, 0.14);
}
.abs-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  max-width: 280px;
  padding: 16px;
  text-align: center;
  user-select: none;
}
.abs-empty-icon {
  color: var(--abs-text-subtle);
  margin-bottom: 4px;
}
.abs-empty-title {
  color: var(--abs-text);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
}
.abs-empty-sub {
  color: var(--abs-text-muted);
  font-size: 11.5px;
  line-height: 1.4;
}
.abs-chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin-top: 8px;
}
.abs-chip {
  height: 24px;
  padding: 0 9px;
  border: 0.5px solid var(--abs-border-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--abs-text-muted);
  font-family: var(--abs-mono);
  font-size: 11px;
  cursor: pointer;
}
.abs-chip:hover:not(:disabled) {
  background: var(--abs-surface-hover);
  border-color: var(--abs-accent);
  color: var(--abs-text);
}
.abs-chip:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: 1px; }
.abs-notice {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  color: var(--abs-text-muted);
  background: color-mix(in srgb, var(--abs-stage) 82%, transparent);
  pointer-events: none;
  text-align: center;
}
.abs-error {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px 6px 10px;
  border-top: 0.5px solid var(--abs-border);
  background: color-mix(in srgb, var(--abs-error) 10%, var(--abs-bg));
  color: var(--abs-error);
  font-size: 11.5px;
  overflow-wrap: anywhere;
}
.abs-error-text { flex: 1; min-width: 0; }
.abs-error-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--abs-error);
  cursor: pointer;
}
.abs-error-close:hover { background: color-mix(in srgb, var(--abs-error) 16%, transparent); }
.abs-error-close:focus-visible { outline: 1px solid var(--abs-error); outline-offset: -1px; }
.abs-status-bar {
  flex: none;
  height: 24px;
  padding: 0 8px 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-top: 0.5px solid var(--abs-border);
  background: var(--abs-bg);
  color: var(--abs-text-subtle);
  font-family: var(--abs-mono);
  font-size: 10.5px;
  user-select: none;
}
.abs-status-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.abs-status-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.abs-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 18px;
  padding: 0 6px;
  border: 0.5px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--abs-text-muted);
  font-family: var(--abs-mono);
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
}
.abs-status-btn:hover { background: var(--abs-surface-hover); color: var(--abs-text); border-color: var(--abs-border); }
.abs-status-btn[aria-pressed="true"] { background: var(--abs-surface); color: var(--abs-text); border-color: var(--abs-border-strong); }
.abs-status-btn-active { border-color: var(--abs-accent); color: var(--abs-accent); }
.abs-status-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
.abs-console-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 14px;
  height: 13px;
  padding: 0 3px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--abs-error) 20%, transparent);
  color: var(--abs-error);
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
}
.abs-console {
  flex: none;
  max-height: 148px;
  display: flex;
  flex-direction: column;
  border-top: 0.5px solid var(--abs-border);
  background: var(--abs-bg);
}
.abs-console-head {
  flex: none;
  height: 24px;
  padding: 0 8px 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 0.5px solid var(--abs-border);
  color: var(--abs-text-subtle);
  font-family: var(--abs-mono);
  font-size: 10px;
}
.abs-console-list {
  flex: 1;
  min-height: 40px;
  overflow-y: auto;
  padding: 4px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-family: var(--abs-mono);
  font-size: 10.5px;
  line-height: 1.4;
}
.abs-console-empty {
  padding: 8px 0;
  color: var(--abs-text-subtle);
  text-align: center;
}
.abs-console-row {
  word-break: break-word;
  white-space: pre-wrap;
  color: var(--abs-text-muted);
}
.abs-console-row-error { color: var(--abs-error); }
.abs-console-row-warning,
.abs-console-row-warn { color: var(--abs-warn); }
.abs-console-row-info { color: var(--abs-text); }
.abs-tabs {
  flex: none;
  height: 24px;
  padding: 0 6px;
  display: flex;
  align-items: center;
  gap: 3px;
  border-bottom: 0.5px solid var(--abs-border);
  background: var(--abs-bg);
  overflow-x: auto;
  scrollbar-width: none;
}
.abs-tabs::-webkit-scrollbar { display: none; }
.abs-tab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 150px;
  height: 18px;
  padding: 0 4px 0 7px;
  border: 0.5px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--abs-text-subtle);
  font-family: var(--abs-mono);
  font-size: 10px;
  flex: none;
}
.abs-tab:hover { background: var(--abs-surface-hover); color: var(--abs-text-muted); }
.abs-tab-active {
  background: var(--abs-surface);
  border-color: var(--abs-border);
  color: var(--abs-text);
}
.abs-tab-btn {
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.abs-tab-btn:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: 1px; border-radius: 2px; }
.abs-tab-close,
.abs-tab-new {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: transparent;
  color: var(--abs-text-subtle);
  font-family: var(--abs-mono);
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
}
.abs-tab-close { width: 14px; height: 14px; }
.abs-tab-new { width: 18px; height: 18px; margin-left: 1px; }
.abs-tab-close:hover,
.abs-tab-new:hover { background: var(--abs-surface-hover); color: var(--abs-text); }
.abs-tab-close:focus-visible,
.abs-tab-new:focus-visible { outline: 1px solid var(--abs-accent); outline-offset: -1px; }
`

function GuideIcon(props) {
  const size = props?.size ?? 20
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
      <rect x="2.5" y="3.5" width="15" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 6.75h15" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="4.65" cy="5.1" r="0.65" fill="currentColor" />
      <circle cx="6.65" cy="5.1" r="0.65" fill="currentColor" />
      <path d="M10 8.4v4.2l3.4-2.1L10 8.4Z" fill="currentColor" />
    </svg>
  )
}

function ArrowIcon({ direction }) {
  const d = direction === 'back' ? 'M12 4.5 6.5 10l5.5 5.5M6.8 10H16' : 'M8 4.5 13.5 10 8 15.5M13.2 10H4'
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ReloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M16 10a6 6 0 1 1-1.76-4.24M16 4.5v3.2h-3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function EnterIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M12.5 3.5v4.5a1.5 1.5 0 0 1-1.5 1.5H3.5M6.25 6.75 3.5 9.5l2.75 2.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DeviceIcon({ presetId }) {
  if (presetId === 'mobile') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="4.5" y="1.75" width="7" height="12.5" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
        <path d="M7.2 12.25h1.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    )
  }
  if (presetId === 'tablet') {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="3" y="2" width="10" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="8" cy="11.9" r="0.65" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="1.75" y="2.5" width="12.5" height="8.75" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.5 13.25h5M8 11.25v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function EmptyBrowserIcon() {
  return (
    <svg className="abs-empty-icon" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <rect x="3.5" y="5" width="21" height="18" rx="3" stroke="currentColor" strokeWidth="1.25" />
      <path d="M3.5 10h21" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="7" cy="7.5" r="0.9" fill="currentColor" />
      <circle cx="10" cy="7.5" r="0.9" fill="currentColor" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function readSavedTheme() {
  try {
    const value = window.localStorage?.getItem(THEME_KEY)
    return THEMES.includes(value) ? value : 'auto'
  } catch {
    return 'auto'
  }
}

function saveTheme(next) {
  try {
    window.localStorage?.setItem(THEME_KEY, next)
  } catch {
    // Ignore storage quota or privacy-mode failures.
  }
}

function readInitialUrl(tab) {
  const params = tab?.navigation?.params
  return params && typeof params === 'object' && typeof params.url === 'string' ? params.url : ''
}

function parseViewportDraft(widthDraft, heightDraft) {
  const width = Number(widthDraft)
  const height = Number(heightDraft)
  if (!Number.isInteger(width) || !Number.isInteger(height)
    || width < MIN_VIEWPORT.width || width > MAX_VIEWPORT.width
    || height < MIN_VIEWPORT.height || height > MAX_VIEWPORT.height) return undefined
  return { width, height }
}

function errorText(error) {
  return error instanceof Error && error.message ? error.message : undefined
}

async function requestJson(url, init) {
  const response = await fetch(url, init)
  let payload
  try {
    payload = await response.json()
  } catch {
    payload = undefined
  }
  if (!response.ok) throw new Error(payload?.error || `Request failed (HTTP ${response.status})`)
  return payload
}

function tabLabel(item, fallback) {
  if (item && typeof item.title === 'string') {
    const title = item.title.trim()
    if (title && title !== 'about:blank') return title
  }
  if (item && typeof item.url === 'string' && item.url && item.url !== 'about:blank') {
    try {
      const parsed = new URL(item.url)
      const path = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : ''
      const shortPath = path.length > 18 ? `${path.slice(0, 17)}…` : path
      return `${parsed.host}${shortPath}`
    } catch {
      return item.url
    }
  }
  return item?.tabId || fallback
}

function apiUrl(sessionId, tabId) {
  const search = new URLSearchParams({ session: sessionId, tab: tabId })
  return `${API}?${search}`
}

/** Sidebar tab body: live agent-browser viewport plus navigation controls. */
function BrowserPane(props) {
  const { sessionId, t: translate } = props
  const { tab } = props.useTabInfo()
  // The content id (not the record id) survives closing and reopening this one-per-session tab,
  // so the browser profile and login state survive with it.
  const tabId = tab.contentId
  const t = translate || ((key) => EN[key] || key)
  const initialUrl = readInitialUrl(tab)

  const [address, setAddress] = useState(initialUrl)
  const [opened, setOpened] = useState(false)
  const [busy, setBusy] = useState(false)
  const [sizing, setSizing] = useState(false)
  const [live, setLive] = useState(false)
  const [hasFrame, setHasFrame] = useState(false)
  const [error, setError] = useState(undefined)
  const [viewport, setViewport] = useState({ width: 1280, height: 800 })
  const [widthDraft, setWidthDraft] = useState('1280')
  const [heightDraft, setHeightDraft] = useState('800')
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [theme, setTheme] = useState(readSavedTheme)
  const [control, setControl] = useState({ mode: 'idle', action: null })
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [consoleLogs, setConsoleLogs] = useState([])
  const [tabs, setTabs] = useState([])

  const wsRef = useRef(undefined)
  const consoleIdRef = useRef(0)
  const canvasRef = useRef(undefined)
  const addressRef = useRef(undefined)
  const popoverRef = useRef(undefined)
  const triggerRef = useRef(undefined)
  const frameMetaRef = useRef(undefined)
  const openedRef = useRef(false)
  const mountedRef = useRef(false)
  const editingRef = useRef(false)
  const viewportEditingRef = useRef(false)
  const pendingViewportRef = useRef(undefined)
  const lastMoveRef = useRef(0)
  const reconnectRef = useRef(undefined)
  const reconnectAttemptsRef = useRef(0)

  const send = useCallback((message) => {
    const ws = wsRef.current
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message))
  }, [])

  const syncViewport = useCallback((width, height) => {
    setViewport(prev => (prev.width === width && prev.height === height ? prev : { width, height }))
    setWidthDraft(prev => (prev === String(width) ? prev : String(width)))
    setHeightDraft(prev => (prev === String(height) ? prev : String(height)))
  }, [])

  const closeSocket = useCallback(() => {
    clearTimeout(reconnectRef.current)
    reconnectRef.current = undefined
    const ws = wsRef.current
    wsRef.current = undefined
    if (ws) {
      ws.onclose = undefined
      ws.onmessage = undefined
      ws.close()
    }
    setLive(false)
  }, [])

  const connect = useCallback(() => {
    if (!mountedRef.current || !openedRef.current) return
    const existing = wsRef.current
    if (existing && (existing.readyState === WebSocket.CONNECTING || existing.readyState === WebSocket.OPEN)) return
    const url = new URL(STREAM, window.location.href)
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'
    url.searchParams.set('session', sessionId)
    url.searchParams.set('tab', tabId)
    const ws = new WebSocket(url.href)
    wsRef.current = ws

    ws.onopen = () => {
      if (wsRef.current !== ws) return
      reconnectAttemptsRef.current = 0
      ws.send(JSON.stringify({ type: 'config', pacing: 'ack', maxFps: 12 }))
    }

    ws.onmessage = (event) => {
      if (wsRef.current !== ws) return
      let message
      try {
        message = JSON.parse(event.data)
      } catch {
        return
      }
      if (message.type === 'status') {
        setLive(message.connected !== false)
      } else if (message.type === 'tabs') {
        const list = Array.isArray(message.tabs)
          ? message.tabs.filter((item) => item && typeof item.tabId === 'string' && (!item.type || item.type === 'page'))
          : []
        setTabs(list)
        const active = list.find((item) => item.active)
        if (active && typeof active.url === 'string' && !editingRef.current) setAddress(active.url)
      } else if (message.type === 'url') {
        if (typeof message.url === 'string' && !editingRef.current) setAddress(message.url)
      } else if (message.type === 'console') {
        const rawLevel = String(message.level || message.kind || 'log').toLowerCase()
        const level = rawLevel === 'err' ? 'error' : (rawLevel === 'warning' ? 'warn' : rawLevel)
        const text = typeof message.text === 'string'
          ? message.text
          : (Array.isArray(message.args)
            ? message.args.map((arg) => (typeof arg === 'string' ? arg : JSON.stringify(arg))).join(' ')
            : JSON.stringify(message.message ?? message.data ?? message))
        if (text) {
          consoleIdRef.current += 1
          const entry = { id: consoleIdRef.current, level, text }
          setConsoleLogs((prev) => {
            const next = [...prev, entry]
            return next.length > MAX_CONSOLE_ENTRIES ? next.slice(next.length - MAX_CONSOLE_ENTRIES) : next
          })
        }
      } else if (message.type === 'frame') {
        const metadata = message.metadata
        frameMetaRef.current = metadata
        const width = metadata?.deviceWidth
        const height = metadata?.deviceHeight
        if (Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0) {
          const pending = pendingViewportRef.current
          if (pending) {
            if (pending.width === width && pending.height === height) {
              pendingViewportRef.current = undefined
              syncViewport(width, height)
            }
          } else if (!viewportEditingRef.current) {
            syncViewport(width, height)
          }
        }
        const image = new Image()
        const finish = () => {
          const socket = wsRef.current
          if (socket === ws && ws.readyState === WebSocket.OPEN && typeof message.seq === 'number') {
            ws.send(JSON.stringify({ type: 'ack', seq: message.seq }))
          }
        }
        image.onload = () => {
          const canvas = canvasRef.current
          if (canvas && image.width > 0 && image.height > 0) {
            if (canvas.width !== image.width) canvas.width = image.width
            if (canvas.height !== image.height) canvas.height = image.height
            canvas.getContext('2d')?.drawImage(image, 0, 0)
            setHasFrame(true)
          }
          finish()
        }
        image.onerror = finish
        image.src = `data:image/jpeg;base64,${message.data}`
      }
    }

    ws.onclose = () => {
      if (wsRef.current !== ws) return
      wsRef.current = undefined
      setLive(false)
      if (!mountedRef.current || !openedRef.current) return
      const attempts = reconnectAttemptsRef.current
      if (attempts >= 3) {
        setError(t('stream.lost'))
        return
      }
      reconnectAttemptsRef.current = attempts + 1
      reconnectRef.current = setTimeout(connect, 800 * (attempts + 1))
    }
  }, [sessionId, tabId, t, syncViewport])

  const perform = useCallback(async (action, value) => {
    setError(undefined)
    if (action === 'open') setBusy(true)
    if (action === 'viewport') setSizing(true)
    try {
      const body = { sessionId, tabId, action }
      if (action === 'open') body.url = value
      if (action === 'viewport') {
        body.width = value.width
        body.height = value.height
      }
      const payload = await requestJson(API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      })
      openedRef.current = true
      setOpened(true)
      if (action === 'open' && typeof payload?.url === 'string') setAddress(payload.url)
      if (action === 'viewport' && payload) {
        const next = { width: payload.width, height: payload.height }
        pendingViewportRef.current = next
        viewportEditingRef.current = false
        syncViewport(next.width, next.height)
      }
      reconnectAttemptsRef.current = 0
      connect()
    } catch (failure) {
      if (action === 'viewport') viewportEditingRef.current = false
      setError(errorText(failure))
    } finally {
      if (action === 'open') setBusy(false)
      if (action === 'viewport') setSizing(false)
    }
  }, [sessionId, tabId, connect, syncViewport])

  useEffect(() => {
    mountedRef.current = true
    let cancelled = false
    ;(async () => {
      try {
        const status = await requestJson(apiUrl(sessionId, tabId))
        if (cancelled) return
        if (status?.opened) {
          openedRef.current = true
          setOpened(true)
          connect()
        } else if (initialUrl) {
          await perform('open', initialUrl)
        }
      } catch (failure) {
        if (!cancelled) setError(errorText(failure) || t('error.generic'))
      }
    })()
    return () => {
      cancelled = true
      mountedRef.current = false
      closeSocket()
    }
    // The tab body is scoped to one session and tab; remounting restores from the host.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, tabId])

  const submit = (event) => {
    event.preventDefault()
    editingRef.current = false
    void perform('open', address)
  }

  const submitSize = (event) => {
    event.preventDefault()
    const size = parseViewportDraft(widthDraft, heightDraft)
    if (!size) {
      setError(t('size.invalid'))
      return
    }
    viewportEditingRef.current = true
    setPopoverOpen(false)
    void perform('viewport', size)
  }

  const choosePreset = (preset) => {
    if (!preset) return
    viewportEditingRef.current = true
    setWidthDraft(String(preset.width))
    setHeightDraft(String(preset.height))
    setPopoverOpen(false)
    void perform('viewport', preset)
  }

  const openQuickUrl = (url) => {
    editingRef.current = false
    setAddress(url)
    void perform('open', url)
  }

  const selectTheme = (next) => {
    if (!THEMES.includes(next)) return
    setTheme(next)
    saveTheme(next)
  }

  const onSizeBlur = (event) => {
    if (!event.relatedTarget?.classList?.contains('abs-size')) viewportEditingRef.current = false
  }

  useEffect(() => {
    if (!popoverOpen) {
      viewportEditingRef.current = false
      return undefined
    }
    const onPointerDown = (event) => {
      if (popoverRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return
      setPopoverOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setPopoverOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [popoverOpen])

  const point = (event) => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    return pointerPosition(canvas.getBoundingClientRect(), frameMetaRef.current, event.clientX, event.clientY)
  }

  const setControlMode = useCallback(async (mode) => {
    try {
      const payload = await requestJson(CONTROL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId, mode }),
      })
      setControl(payload && typeof payload.mode === 'string' ? payload : { mode, action: null })
    } catch {
      // Keep UI usable even if control sync fails transiently.
    }
  }, [sessionId])

  useEffect(() => {
    if (!opened) {
      setControl({ mode: 'idle', action: null })
      setTabs([])
      return undefined
    }
    let cancelled = false
    const poll = async () => {
      try {
        const payload = await requestJson(`${CONTROL}?${new URLSearchParams({ session: sessionId })}`, { cache: 'no-store' })
        if (!cancelled && payload && typeof payload.mode === 'string') {
          setControl((prev) => (prev.mode === payload.mode && prev.action === (payload.action ?? null)
            ? prev
            : { mode: payload.mode, action: payload.action ?? null }))
        }
      } catch {
        // Retry on the next interval.
      }
    }
    void poll()
    const timer = window.setInterval(() => { void poll() }, 1000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [opened, sessionId])

  const performTabAction = useCallback(async (action, extra = {}) => {
    setError(undefined)
    if (control.mode === 'agent') void setControlMode('user')
    try {
      await requestJson(API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId, tabId, action, ...extra }),
      })
    } catch (failure) {
      setError(errorText(failure))
    }
  }, [sessionId, tabId, control.mode, setControlMode])

  const onMouseDown = (event) => {
    event.currentTarget.focus({ preventScroll: true })
    if (control.mode === 'agent') void setControlMode('user')
    const position = point(event)
    if (position) send(mouseMessage('mousePressed', position, event, Math.max(1, event.detail || 1)))
  }

  const onMouseUp = (event) => {
    const position = point(event)
    if (position) send(mouseMessage('mouseReleased', position, event, 0))
  }

  const onMouseMove = (event) => {
    const now = performance.now()
    if (now - lastMoveRef.current < 33) return
    lastMoveRef.current = now
    const position = point(event)
    if (position) send(mouseMessage('mouseMoved', position, event, 0))
  }

  const onKeyDown = (event) => {
    event.preventDefault()
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'v') {
      void Promise.resolve()
        .then(() => navigator.clipboard?.readText())
        .then((text) => { if (text) send(insertTextMessage(text)) })
        .catch(() => {})
      return
    }
    const messages = keyboardMessages(event)
    send(messages.down)
    if (event.key === 'Escape') {
      send(messages.up)
      event.currentTarget.blur()
      addressRef.current?.focus()
    }
  }

  const onKeyUp = (event) => {
    event.preventDefault()
    send(keyboardMessages(event).up)
  }

  const onContextMenu = (event) => {
    event.preventDefault()
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const onWheel = (event) => {
      event.preventDefault()
      const position = point(event)
      if (position) send(wheelMessage(position, event))
    }
    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [send])

  const notice = !error && (busy || (opened && !hasFrame)) ? (busy ? t('opening') : t('connecting')) : undefined
  const controlsDisabled = !opened || busy || sizing || !live
  const sizeDisabled = !opened || busy || sizing
  const preset = VIEWPORT_PRESETS.find((item) => item.width === viewport.width && item.height === viewport.height)
  const presetId = preset ? preset.id : 'custom'
  const errorCount = consoleLogs.filter((entry) => entry.level === 'error').length
  const dotState = control.mode === 'agent'
    ? 'agent'
    : (control.mode === 'user' ? 'warn' : (live && hasFrame ? 'live' : (busy || opened ? 'warn' : 'idle')))
  const statusLeft = control.mode === 'agent'
    ? `${t('control.agent')}${control.action ? `: ${control.action}` : ''}`
    : (control.mode === 'user'
      ? t('control.manual')
      : (live && hasFrame
        ? t('status.live')
        : (busy ? t('opening') : (opened ? t('connecting') : t('status.idle')))))

  return (
    <div className="abs-root" data-abs-theme={theme === 'auto' ? undefined : theme}>
      <style>{CSS}</style>
      <div className="abs-header">
        <div className="abs-nav">
          <button type="button" className="abs-tool" title={t('back')} aria-label={t('back')} disabled={controlsDisabled} onClick={() => { void perform('back') }}>
            <ArrowIcon direction="back" />
          </button>
          <button type="button" className="abs-tool" title={t('forward')} aria-label={t('forward')} disabled={controlsDisabled} onClick={() => { void perform('forward') }}>
            <ArrowIcon direction="forward" />
          </button>
          <button type="button" className="abs-tool" title={t('reload')} aria-label={t('reload')} disabled={!opened || busy} onClick={() => { void perform('reload') }}>
            <ReloadIcon />
          </button>
        </div>
        <form className="abs-url-form" onSubmit={submit}>
          <span className={`abs-dot abs-dot-${dotState}`} aria-hidden="true" />
          <input
            ref={addressRef}
            className="abs-address"
            value={address}
            aria-label={t('address.label')}
            placeholder={t('address.placeholder')}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            onFocus={() => { editingRef.current = true }}
            onBlur={() => { editingRef.current = false }}
            onChange={(event) => { editingRef.current = true; setAddress(event.target.value) }}
          />
          <button
            type="submit"
            className="abs-go-inline"
            title={t('go')}
            aria-label={t('go')}
            disabled={busy || !address.trim()}
          >
            <EnterIcon />
          </button>
        </form>
        <button
          ref={triggerRef}
          type="button"
          className="abs-viewport-btn"
          title={t('size.preset')}
          aria-label={`${t('size.preset')}: ${viewport.width}×${viewport.height}`}
          aria-haspopup="dialog"
          aria-expanded={popoverOpen}
          onClick={() => { setPopoverOpen((prev) => !prev) }}
        >
          <DeviceIcon presetId={presetId} />
          <span>{`${viewport.width}×${viewport.height}`}</span>
        </button>
        {popoverOpen && (
          <div ref={popoverRef} className="abs-popover" role="dialog" aria-label={t('size.preset')}>
            <div className="abs-segmented" role="group" aria-label={t('size.preset')}>
              {VIEWPORT_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="abs-seg-btn"
                  aria-pressed={presetId === item.id}
                  disabled={sizeDisabled}
                  onClick={() => { choosePreset(item) }}
                >
                  {t(`size.${item.id}`)}
                </button>
              ))}
            </div>
            <form className="abs-size-form" onSubmit={submitSize}>
              <input
                className="abs-size"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                spellCheck={false}
                value={widthDraft}
                aria-label={t('size.width')}
                title={t('size.width')}
                disabled={sizeDisabled}
                onFocus={() => { viewportEditingRef.current = true }}
                onBlur={onSizeBlur}
                onChange={(event) => { viewportEditingRef.current = true; setWidthDraft(event.target.value) }}
              />
              <span className="abs-times" aria-hidden="true">×</span>
              <input
                className="abs-size"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                spellCheck={false}
                value={heightDraft}
                aria-label={t('size.height')}
                title={t('size.height')}
                disabled={sizeDisabled}
                onFocus={() => { viewportEditingRef.current = true }}
                onBlur={onSizeBlur}
                onChange={(event) => { viewportEditingRef.current = true; setHeightDraft(event.target.value) }}
              />
              <button type="submit" className="abs-apply" disabled={sizeDisabled}>{t('size.apply')}</button>
            </form>
            <div className="abs-popover-divider" />
            <div className="abs-theme-row">
              <span className="abs-theme-label">{t('theme.label')}</span>
              <div className="abs-segmented" role="group" aria-label={t('theme.label')}>
                {THEMES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="abs-seg-btn"
                    aria-pressed={theme === item}
                    onClick={() => { selectTheme(item) }}
                  >
                    {t(`theme.${item}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      {tabs.length >= 2 && (
        <div className="abs-tabs" role="tablist" aria-label={t('tabs.list')}>
          {tabs.map((item) => (
            <div key={item.tabId} className={`abs-tab${item.active ? ' abs-tab-active' : ''}`}>
              <button
                type="button"
                role="tab"
                aria-selected={Boolean(item.active)}
                className="abs-tab-btn"
                title={item.url || item.title || item.tabId}
                onClick={() => { void performTabAction('tab_switch', { targetTabId: item.tabId }) }}
              >
                {tabLabel(item, t('tabs.untitled'))}
              </button>
              <button
                type="button"
                className="abs-tab-close"
                title={t('tabs.close')}
                aria-label={`${t('tabs.close')}: ${tabLabel(item, item.tabId)}`}
                onClick={() => { void performTabAction('tab_close', { targetTabId: item.tabId }) }}
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            className="abs-tab-new"
            title={t('tabs.new')}
            aria-label={t('tabs.new')}
            onClick={() => { void performTabAction('tab_new') }}
          >
            +
          </button>
        </div>
      )}
      <div className="abs-viewport">
        {!opened && !busy && (
          <div className="abs-empty">
            <EmptyBrowserIcon />
            <div className="abs-empty-title">{t('empty.title')}</div>
            <div className="abs-empty-sub">{t('empty.subtitle')}</div>
            <div className="abs-chips">
              {QUICK_URLS.map((url) => (
                <button
                  key={url}
                  type="button"
                  className="abs-chip"
                  onClick={() => { openQuickUrl(url) }}
                >
                  {url}
                </button>
              ))}
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="abs-canvas"
          style={hasFrame ? undefined : { display: 'none' }}
          tabIndex={0}
          role="application"
          aria-label={t('viewport.label')}
          aria-keyshortcuts="Escape"
          title={t('viewport.hint')}
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          onContextMenu={onContextMenu}
        />
        {notice && <div className="abs-notice" role="status">{notice}</div>}
      </div>
      {error && (
        <div className="abs-error" role="alert">
          <span className="abs-error-text">{error}</span>
          <button
            type="button"
            className="abs-error-close"
            title={t('error.dismiss')}
            aria-label={t('error.dismiss')}
            onClick={() => { setError(undefined) }}
          >
            <CloseIcon />
          </button>
        </div>
      )}
      {consoleOpen && (
        <div className="abs-console" role="region" aria-label={t('console.toggle')}>
          <div className="abs-console-head">
            <span>{`${t('console.toggle')} (${consoleLogs.length})`}</span>
            <button type="button" className="abs-status-btn" onClick={() => { setConsoleLogs([]) }}>
              {t('console.clear')}
            </button>
          </div>
          <div className="abs-console-list">
            {consoleLogs.length === 0 ? (
              <div className="abs-console-empty">{t('console.empty')}</div>
            ) : consoleLogs.map((entry) => (
              <div key={entry.id} className={`abs-console-row abs-console-row-${entry.level}`}>{entry.text}</div>
            ))}
          </div>
        </div>
      )}
      <div className="abs-status-bar">
        <span className="abs-status-group" title={live && hasFrame ? t('status.esc') : t('status.waiting')}>
          {statusLeft}
        </span>
        <div className="abs-status-actions">
          {opened && (
            control.mode === 'user' ? (
              <button
                type="button"
                className="abs-status-btn abs-status-btn-active"
                onClick={() => { void setControlMode('idle') }}
              >
                {t('control.handback')}
              </button>
            ) : (
              <button
                type="button"
                className="abs-status-btn"
                onClick={() => { void setControlMode('user') }}
              >
                {t('control.takeover')}
              </button>
            )
          )}
          <button
            type="button"
            className="abs-status-btn"
            aria-pressed={consoleOpen}
            onClick={() => { setConsoleOpen((prev) => !prev) }}
          >
            <span>{t('console.toggle')}</span>
            {errorCount > 0 && <span className="abs-console-badge">{errorCount}</span>}
          </button>
        </div>
      </div>
    </div>
  )
}

export function apply(ctx) {
  const t = ctx.locale.bind(NAMESPACE)
  ctx.effect(() => ctx.locale.register(NAMESPACE, { en: EN, vi: VI }), 'agent-browser-sidebar: copy')
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: PACKAGE_ID,
    kind: KIND,
    multiple: false,
    title: () => t('type.label'),
    guide: [{
      id: 'new',
      order: 35,
      title: () => t('guide.title'),
      description: () => t('guide.description'),
      icon: GuideIcon,
    }],
  }), 'agent-browser-sidebar: type')
  ctx.effect(() => ctx.sidebarRight.registerCloseHandler(KIND, (sessionId, tab) => {
    void fetch(API, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionId, tabId: tab.contentId, action: 'close' }),
      keepalive: true,
    }).catch(() => {})
  }), 'agent-browser-sidebar: close')
  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: PACKAGE_ID,
    locale: NAMESPACE,
  }, BrowserPane)), 'agent-browser-sidebar: body')
  ctx.effect(() => {
    let disposed = false
    let busy = false
    const checked = new Set()
    const tick = async () => {
      if (disposed || busy) return
      const sessionId = ctx.sidebarRight.mounted.getSnapshot()
      if (!sessionId) return
      busy = true
      try {
        const response = await fetch(`${PENDING}?${new URLSearchParams({ session: sessionId })}`, { cache: 'no-store' })
        if (!response.ok) return
        const payload = await response.json()
        if (disposed) return
        if (typeof payload?.url === 'string') {
          if (ctx.sidebarRight.mounted.getSnapshot() !== sessionId) return
          ctx.sidebarRight.openTab(KIND, { params: { url: payload.url }, revealIfOpened: true })
          await fetch(PENDING, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ sessionId }),
          })
          return
        }
        if (checked.has(sessionId)) return
        // Resume a browser the Session already has, e.g. opened by the agent before this page loaded.
        const statusResponse = await fetch(`${API}?${new URLSearchParams({ session: sessionId, tab: CONTENT_ID })}`, { cache: 'no-store' })
        if (!statusResponse.ok || disposed) return
        const status = await statusResponse.json()
        if (!status?.opened) {
          checked.add(sessionId)
          return
        }
        if (ctx.sidebarRight.mounted.getSnapshot() !== sessionId) return
        if (ctx.sidebarRight.openTabs.getSnapshot().some(tab => tab.sessionId === sessionId && tab.kind === KIND)) {
          checked.add(sessionId)
          return
        }
        ctx.sidebarRight.openTab(KIND, { revealIfOpened: true })
        checked.add(sessionId)
      } catch {
        // A failed poll is retried on the next tick; it must not break the UI.
      } finally {
        busy = false
      }
    }
    const timer = window.setInterval(() => { void tick() }, 1000)
    const unsubscribe = ctx.sidebarRight.mounted.subscribe(() => { void tick() })
    void tick()
    return () => {
      disposed = true
      window.clearInterval(timer)
      unsubscribe()
    }
  }, 'agent-browser-sidebar: tool opens')
}
