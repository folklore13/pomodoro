import { useState } from 'react'
import { DEFAULT_SETTINGS, type Settings } from '../../../shared/types'
import { Pom } from './Pom'

interface StepperProps {
  label: string
  dot?: string
  value: number
  unit?: string
  min: number
  max: number
  onChange: (value: number) => void
}

function Stepper({ label, dot, value, unit, min, max, onChange }: StepperProps): React.JSX.Element {
  return (
    <div className="row">
      <div className="row__label">
        {dot && <span className="row__dot" style={{ background: dot }} />}
        {label}
      </div>
      <div className="stepper">
        <button
          className="step-btn btn-press"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          -
        </button>
        <div className="stepper__value">
          {value}
          {unit ? ` ${unit}` : ''}
        </div>
        <button
          className="step-btn btn-press"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  )
}

interface ToggleProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

function Toggle({ label, checked, onChange }: ToggleProps): React.JSX.Element {
  return (
    <div className="row">
      <div className="row__label">{label}</div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`switch${checked ? ' switch--on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="switch__knob" />
      </button>
    </div>
  )
}

interface Props {
  settings: Settings
  onSave: (settings: Settings) => void
}

export function SettingsScreen({ settings, onSave }: Props): React.JSX.Element {
  const [draft, setDraft] = useState<Settings>(settings)
  const set = <K extends keyof Settings>(key: K, value: Settings[K]): void =>
    setDraft((d) => ({ ...d, [key]: value }))
  const changed = JSON.stringify(draft) !== JSON.stringify(settings)

  return (
    <section className="settings">
      <div className="settings__head">
        <div>
          <h1 className="settings__title">Make it yours</h1>
          <p className="settings__sub">Tune the rhythm to the way you work.</p>
        </div>
        <Pom pose="gear" mood="smile" size={96} />
      </div>

      <div className="settings__grid">
        <div className="card panel">
          <div className="panel__title panel__title--lg">Durations</div>
          <Stepper
            label="Focus"
            dot="var(--coral)"
            unit="min"
            min={1}
            max={120}
            value={draft.focusMin}
            onChange={(v) => set('focusMin', v)}
          />
          <Stepper
            label="Short break"
            dot="var(--mint)"
            unit="min"
            min={1}
            max={60}
            value={draft.shortMin}
            onChange={(v) => set('shortMin', v)}
          />
          <Stepper
            label="Long break"
            dot="var(--sky)"
            unit="min"
            min={1}
            max={90}
            value={draft.longMin}
            onChange={(v) => set('longMin', v)}
          />
          <div className="row row--divider">
            <Stepper
              label="Sessions before long break"
              min={2}
              max={8}
              value={draft.sessionsPerCycle}
              onChange={(v) => set('sessionsPerCycle', v)}
            />
          </div>
        </div>

        <div className="card panel">
          <div className="panel__title panel__title--lg">Behaviour</div>
          <Toggle
            label="Countdown in menu bar"
            checked={draft.menuBarCountdown}
            onChange={(v) => set('menuBarCountdown', v)}
          />
          <Toggle
            label="Notify when a session ends"
            checked={draft.notify}
            onChange={(v) => set('notify', v)}
          />
          <Toggle label="Play a sound" checked={draft.sound} onChange={(v) => set('sound', v)} />
          <Toggle
            label="Auto-start next session"
            checked={draft.autoStart}
            onChange={(v) => set('autoStart', v)}
          />
          <div className="row--divider">
            <Toggle
              label="Launch at login"
              checked={draft.launchAtLogin}
              onChange={(v) => set('launchAtLogin', v)}
            />
          </div>
        </div>
      </div>

      <div className="settings__actions">
        <button
          className="main-btn main-btn--white main-btn--sm btn-press"
          onClick={() => setDraft(DEFAULT_SETTINGS)}
        >
          Reset to defaults
        </button>
        <button
          className="main-btn main-btn--sm btn-press"
          disabled={!changed}
          onClick={() => onSave(draft)}
        >
          Save
        </button>
      </div>
    </section>
  )
}
