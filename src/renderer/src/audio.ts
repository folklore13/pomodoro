let ctx: AudioContext | null = null

/** A short, soft three-note chime made with the Web Audio API, so no sound file is needed. */
export function playChime(): void {
  ctx ??= new AudioContext()
  const start = ctx.currentTime + 0.02
  const notes = [523.25, 659.25, 783.99] // C5, E5, G5
  notes.forEach((freq, i) => {
    const osc = ctx!.createOscillator()
    const gain = ctx!.createGain()
    const t = start + i * 0.18
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.25, t + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9)
    osc.connect(gain).connect(ctx!.destination)
    osc.start(t)
    osc.stop(t + 0.95)
  })
}
