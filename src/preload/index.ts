import { contextBridge, ipcRenderer } from 'electron'
import type { PomodoroApi } from '../shared/types'

function subscribe<T>(channel: string, callback: (value: T) => void): () => void {
  const listener = (_event: unknown, value: T): void => callback(value)
  ipcRenderer.on(channel, listener)
  return () => ipcRenderer.removeListener(channel, listener)
}

const api: PomodoroApi = {
  getState: () => ipcRenderer.invoke('timer:get'),
  send: (command) => ipcRenderer.invoke('timer:command', command),
  onState: (callback) => subscribe('timer:state', callback),
  onCompleted: (callback) => subscribe('timer:completed', callback),
  getToday: () => ipcRenderer.invoke('stats:today'),
  onToday: (callback) => subscribe('stats:today', callback),
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveSettings: (settings) => ipcRenderer.invoke('settings:save', settings),
  onSettings: (callback) => subscribe('settings:changed', callback),
  onNavigate: (callback) => subscribe('navigate', callback),
  openMain: (view) => ipcRenderer.send('window:open', view),
  quit: () => ipcRenderer.send('app:quit')
}

contextBridge.exposeInMainWorld('api', api)
