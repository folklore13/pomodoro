import { useEffect, useState } from 'react'
import {
  DEFAULT_SETTINGS,
  type Settings,
  type TimerSnapshot,
  type TodayStats
} from '../../../shared/types'

/** Subscribe to a value that the main process owns: fetch it once, then follow its updates. */
function useMainValue<T>(
  initial: T,
  get: () => Promise<T>,
  subscribe: (callback: (value: T) => void) => () => void
): T {
  const [value, setValue] = useState<T>(initial)
  useEffect(() => {
    let active = true
    get().then((v) => active && setValue(v))
    const off = subscribe(setValue)
    return () => {
      active = false
      off()
    }
    // get and subscribe come from window.api and never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return value
}

export function useTimer(): TimerSnapshot | null {
  return useMainValue<TimerSnapshot | null>(
    null,
    () => window.api.getState(),
    (cb) => window.api.onState(cb)
  )
}

export function useToday(): TodayStats {
  return useMainValue<TodayStats>(
    { sessions: 0, minutes: 0 },
    () => window.api.getToday(),
    (cb) => window.api.onToday(cb)
  )
}

export function useSettings(): Settings {
  return useMainValue<Settings>(
    DEFAULT_SETTINGS,
    () => window.api.getSettings(),
    (cb) => window.api.onSettings(cb)
  )
}
