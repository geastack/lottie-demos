import { ReactiveComponent } from '@geastack/core'
import { PRESETS, timer } from '../stores/TimerStore'

export class Presets extends ReactiveComponent {
  template() {
    return (
      <div class="page">
        <span class="eyebrow">Timer</span>
        <span class="title">Set a timer</span>
        <div class="grid">
          {PRESETS.map((preset) => (
            <div class="tile" onClick={() => timer.start(preset)}>
              <span class="minutes">{`${preset.minutes} min`}</span>
              <span class="label">{preset.label}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }
}
