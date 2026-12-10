import { app, BrowserWindow, ipcMain, Notification } from 'electron'
import { join } from 'path'
import { electronApp, optimizer } from '@electron-toolkit/utils'
import { createTray, type TrayControls } from './tray'
import { createMainWindow, createPopover, showPopover } from './windows'
import { Timer, type CompletedEvent, type TimerConfig } from './timer'
import { SessionStore } from './sessions'
import { SettingsStore, sanitizeSettings } from './settings'
import type { Mode, Settings, TimerCommand, TimerSnapshot, View } from '../shared/types'
import appIcon from '../../resources/icon.png?asset'

let mainWindow: BrowserWindow | null = null
let popover: BrowserWindow | null = null
let tray: TrayControls | null = null
let isQuitting = false

let sessions: SessionStore
let settings: SettingsStore
let timer: Timer
let lastKey = ''

function timerConfig(s: Settings): TimerConfig {
  return {
    durations: { focus: s.focusMin * 60_000, short: s.shortMin * 60_000, long: s.longMin * 60_000 },
    sessionsPerCycle: s.sessionsPerCycle
  }
}

function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const mm = String(Math.floor(total / 60)).padStart(2, '0')
  const ss = String(total % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

/** Send a message to every window that exists. */
function sendAll(channel: string, ...args: unknown[]): void {
  for (const win of [mainWindow, popover]) {
    if (win && !win.isDestroyed()) win.webContents.send(channel, ...args)
  }
}

function updateTrayTitle(snapshot: TimerSnapshot): void {
  const active = snapshot.status === 'running' || snapshot.status === 'paused'
  tray?.setTitle(active && settings.get().menuBarCountdown ? formatClock(snapshot.remainingMs) : '')
}

/** Send the state only when something visible changed (once per second while running). */
function publish(force = false): void {
  const snapshot = timer.snapshot()
  const key = `${snapshot.mode}|${snapshot.status}|${Math.ceil(snapshot.remainingMs / 1000)}|${snapshot.cycle}`
  if (!force && key === lastKey) return
  lastKey = key
  sendAll('timer:state', snapshot)
  updateTrayTitle(snapshot)
}

function showMain(view?: View): void {
  if (!mainWindow) return
  popover?.hide()
  mainWindow.show()
  mainWindow.focus()
  if (view) mainWindow.webContents.send('navigate', view)
}

function onCompleted(event: CompletedEvent): void {
  const s = settings.get()
  if (event.mode === 'focus') {
    sessions.add({
      startedAt: event.startedAt,
      endedAt: event.endedAt,
      durationMs: event.durationMs
    })
    sendAll('stats:today', sessions.today())
  }
  sendAll('timer:completed', event.mode satisfies Mode)

  if (s.notify && Notification.isSupported()) {
    const snapshot = timer.snapshot()
    const longNext = snapshot.cycle >= snapshot.sessionsPerCycle
    const minutes = longNext ? s.longMin : s.shortMin
    new Notification({
      title: event.mode === 'focus' ? 'Focus session done' : 'Break over',
      body:
        event.mode === 'focus'
          ? `Time for a ${minutes} minute break.`
          : 'Ready for the next focus session?'
    }).show()
  }
  app.dock?.bounce('informational')

  if (s.autoStart) timer.start()
}

function applyCommand(command: TimerCommand): void {
  if (command.type === 'toggle') timer.toggle()
  else if (command.type === 'reset') timer.reset()
  else if (command.type === 'skip') timer.skip()
  else if (command.type === 'skipBreak') timer.skipBreak()
  else if (command.type === 'setMode') timer.setMode(command.mode)
}

function applySettings(next: Settings): void {
  timer.configure(timerConfig(next))
  if (app.isPackaged) app.setLoginItemSettings({ openAtLogin: next.launchAtLogin })
  sendAll('settings:changed', next)
  publish(true)
}

function togglePopover(): void {
  if (!popover || !tray) return
  if (popover.isVisible()) popover.hide()
  else showPopover(popover, tray.getBounds())
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('dev.pomodoro.app')
  // Packaged builds take the icon from build/icon.icns; in dev the Electron binary would show its own.
  if (!app.isPackaged) app.dock?.setIcon(appIcon)
  const dir = app.getPath('userData')
  sessions = new SessionStore(join(dir, 'sessions.json'))
  settings = new SettingsStore(join(dir, 'settings.json'))
  timer = new Timer(Date.now, timerConfig(settings.get()))

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('timer:get', () => timer.snapshot())
  ipcMain.handle('timer:command', (_event, command: TimerCommand) => {
    applyCommand(command)
    publish(true)
    return timer.snapshot()
  })
  ipcMain.handle('stats:today', () => sessions.today())
  ipcMain.handle('settings:get', () => settings.get())
  ipcMain.handle('settings:save', (_event, next: Settings) => {
    const saved = settings.save(sanitizeSettings(next))
    applySettings(saved)
    return saved
  })
  ipcMain.on('window:open', (_event, view?: View) => showMain(view))
  ipcMain.on('app:quit', () => app.quit())

  mainWindow = createMainWindow(() => isQuitting)
  popover = createPopover()
  tray = createTray({
    onClick: togglePopover,
    onOpen: () => showMain(),
    onSettings: () => showMain('settings'),
    onQuit: () => app.quit()
  })
  applySettings(settings.get())

  setInterval(() => {
    const completed = timer.tick()
    if (completed) onCompleted(completed)
    publish(completed !== null)
  }, 250)

  app.on('activate', () => showMain())
})

app.on('before-quit', () => {
  isQuitting = true
})
