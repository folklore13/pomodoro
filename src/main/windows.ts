import { BrowserWindow, screen, shell, type Rectangle } from 'electron'
import { join } from 'path'
import { is } from '@electron-toolkit/utils'

const webPreferences = {
  preload: join(__dirname, '../preload/index.js'),
  sandbox: false,
  // Keep the countdown and the sound working while the window is hidden.
  backgroundThrottling: false,
  autoplayPolicy: 'no-user-gesture-required' as const
}

function load(win: BrowserWindow, hash: string): void {
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(`${process.env['ELECTRON_RENDERER_URL']}#${hash}`)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'), { hash })
  }
}

export function createMainWindow(isQuitting: () => boolean): BrowserWindow {
  const win = new BrowserWindow({
    width: 1040,
    height: 680,
    minWidth: 880,
    minHeight: 600,
    show: false,
    backgroundColor: '#FFFFFF',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 15 },
    webPreferences
  })

  win.on('ready-to-show', () => win.show())

  // Closing the window keeps the timer running in the menu bar.
  win.on('close', (event) => {
    if (!isQuitting()) {
      event.preventDefault()
      win.hide()
    }
  })

  win.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  load(win, 'main')
  return win
}

export const POPOVER_SIZE = { width: 400, height: 640 }

export function createPopover(): BrowserWindow {
  const win = new BrowserWindow({
    ...POPOVER_SIZE,
    show: false,
    frame: false,
    transparent: true,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences
  })
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  win.on('blur', () => win.hide())
  load(win, 'popover')
  return win
}

/** Show the popover centred under the tray icon, kept inside the screen. */
export function showPopover(win: BrowserWindow, trayBounds: Rectangle): void {
  const display = screen.getDisplayMatching(trayBounds)
  const area = display.workArea
  const x = Math.round(trayBounds.x + trayBounds.width / 2 - POPOVER_SIZE.width / 2)
  const clampedX = Math.min(Math.max(x, area.x + 4), area.x + area.width - POPOVER_SIZE.width - 4)
  win.setPosition(clampedX, Math.round(trayBounds.y + trayBounds.height + 2), false)
  win.show()
  win.focus()
}
