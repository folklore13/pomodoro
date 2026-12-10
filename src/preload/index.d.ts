import type { PomodoroApi } from '../shared/types'

declare global {
  interface Window {
    api: PomodoroApi
  }
}
