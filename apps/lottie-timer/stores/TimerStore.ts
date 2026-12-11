import { Store } from '@geastack/core'

export interface Preset {
  label: string
  minutes: number
}

export const PRESETS: Preset[] = [
  { label: 'Plank', minutes: 1 },
  { label: 'Tea', minutes: 3 },
  { label: 'Eggs', minutes: 5 },
  { label: 'Pasta', minutes: 10 },
]

// Checked a few times a second so the display never lags a whole second.
const TICK_MS = 250

// The countdown reads the clock on every tick instead of counting ticks, so a
// late or skipped tick never stretches the timer.
class TimerStore extends Store {
  screen: 'presets' | 'running' | 'ringing' = 'presets'
  label = ''
  seconds = 0
  paused = false
  remainingMs = 0
  deadline = 0
  interval = 0

  start(preset: Preset) {
    this.label = preset.label
    this.remainingMs = preset.minutes * 60_000
    this.seconds = preset.minutes * 60
    this.paused = false
    this.screen = 'running'
    this.run()
  }

  pause() {
    clearInterval(this.interval)
    this.remainingMs = this.deadline - Date.now()
    this.paused = true
  }

  resume() {
    this.paused = false
    this.run()
  }

  stop() {
    clearInterval(this.interval)
    this.screen = 'presets'
  }

  run() {
    clearInterval(this.interval)
    this.deadline = Date.now() + this.remainingMs
    this.interval = setInterval(() => this.tick(), TICK_MS)
  }

  tick() {
    const left = Math.ceil((this.deadline - Date.now()) / 1000)

    if (left <= 0) {
      clearInterval(this.interval)
      this.screen = 'ringing'
      return
    }

    if (left !== this.seconds) this.seconds = left
  }
}

export const timer = new TimerStore()
