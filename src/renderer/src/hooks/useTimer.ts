import { useEffect, useState } from 'react'
import type { TimerSnapshot, TodayStats } from '../../../shared/types'

export function useTimer(): TimerSnapshot | null {
  const [snapshot, setSnapshot] = useState<TimerSnapshot | null>(null)
  useEffect(() => {
    let active = true
    window.api.getState().then((s) => active && setSnapshot(s))
    const off = window.api.onState(setSnapshot)
    return () => {
      active = false
      off()
    }
  }, [])
  return snapshot
}

export function useToday(): TodayStats {
  const [stats, setStats] = useState<TodayStats>({ sessions: 0, minutes: 0 })
  useEffect(() => {
    let active = true
    window.api.getToday().then((s) => active && setStats(s))
    const off = window.api.onToday(setStats)
    return () => {
      active = false
      off()
    }
  }, [])
  return stats
}
