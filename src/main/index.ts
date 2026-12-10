import { app, BrowserWindow, ipcMain, Notification, shell } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import { createTray, type TrayControls } from './tray'
import { Timer, type CompletedEvent } from './timer'
import { SessionStore } from './sessions'
import type { TimerCommand, TimerSnapshot } from '../shared/types'

let mainWindow: BrowserWindow | null = null
let tray: TrayControls | null = null
let isQuitting = false

const timer = new Timer()
let store: SessionStore
let lastKey = ''

function createWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 1040,
    height: 680,
    minWidth: 880,
    minHeight: 600,
    show: false,
    backgroundColor: '#FFFFFF',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 15 },
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      // Keep the countdown smooth while the window is hidden.
      backgroundThrottling: false
    }
  })

  win.on('ready-to-show', () => win.show())

  // Closing the window keeps the timer running in the menu bar.
  win.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      win.hide()
    }
  })

  win.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
  return win
}

function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const mm = String(Math.floor(total / 60)).padStart(2, '0')
  const ss = String(total % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

function broadcast(snapshot: TimerSnapshot): void {
  mainWindow?.webContents.send('timer:state', snapshot)
  tray?.setTitle(
    snapshot.status === 'running' || snapshot.status === 'paused'
      ? formatClock(snapshot.remainingMs)
      : ''
  )
}

/** Send the state only when something visible changed (once per second while running). */
function publish(force = false): void {
  const snapshot = timer.snapshot()
  const key = `${snapshot.mode}|${snapshot.status}|${Math.ceil(snapshot.remainingMs / 1000)}|${snapshot.cycle}`
  if (!force && key === lastKey) return
  lastKey = key
  broadcast(snapshot)
}

function onCompleted(event: CompletedEvent): void {
  if (event.mode === 'focus') {
    store.add({ startedAt: event.startedAt, endedAt: event.endedAt, durationMs: event.durationMs })
    mainWindow?.webContents.send('stats:today', store.today())
  }
  const snapshot = timer.snapshot()
  const next = snapshot.cycle >= 4 ? 'a 15 minute break' : 'a 5 minute break'
  if (Notification.isSupported()) {
    new Notification({
      title: event.mode === 'focus' ? 'Focus session done' : 'Break over',
      body: event.mode === 'focus' ? `Time for ${next}.` : 'Ready for the next focus session?'
    }).show()
  }
  app.dock?.bounce('informational')
}

function applyCommand(command: TimerCommand): void {
  if (command.type === 'toggle') timer.toggle()
  else if (command.type === 'reset') timer.reset()
  else if (command.type === 'skip') timer.skip()
  else if (command.type === 'setMode') timer.setMode(command.mode)
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('dev.pomodoro.app')
  store = new SessionStore(join(app.getPath('userData'), 'sessions.json'))

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('timer:get', () => timer.snapshot())
  ipcMain.handle('timer:command', (_event, command: TimerCommand) => {
    applyCommand(command)
    publish(true)
    return timer.snapshot()
  })
  ipcMain.handle('stats:today', () => store.today())

  mainWindow = createWindow()
  tray = createTray(mainWindow, () => app.quit())

  setInterval(() => {
    const completed = timer.tick()
    if (completed) onCompleted(completed)
    publish(completed !== null)
  }, 250)

  app.on('activate', () => {
    // Dock icon click: bring the hidden window back.
    mainWindow?.show()
  })
})

app.on('before-quit', () => {
  isQuitting = true
})
