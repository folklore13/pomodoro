import { contextBridge, ipcRenderer } from 'electron'
import type { PomodoroApi, TimerSnapshot, TodayStats } from '../shared/types'

function subscribe<T>(channel: string, callback: (value: T) => void): () => void {
  const listener = (_event: unknown, value: T): void => callback(value)
  ipcRenderer.on(channel, listener)
  return () => ipcRenderer.removeListener(channel, listener)
}

const api: PomodoroApi = {
  getState: () => ipcRenderer.invoke('timer:get'),
  send: (command) => ipcRenderer.invoke('timer:command', command),
  onState: (callback) => subscribe<TimerSnapshot>('timer:state', callback),
  getToday: () => ipcRenderer.invoke('stats:today'),
  onToday: (callback) => subscribe<TodayStats>('stats:today', callback)
}

contextBridge.exposeInMainWorld('api', api)
