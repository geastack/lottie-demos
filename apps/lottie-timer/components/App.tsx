import { ReactiveComponent } from '@geastack/core'
import { timer } from '../stores/TimerStore'
import { Countdown } from './Countdown'
import { Presets } from './Presets'
import { Ringing } from './Ringing'
import './App.css'

// Pick a preset, watch it count down, then dismiss the alarm.
export class App extends ReactiveComponent {
  template() {
    return (
      <div class="screen">
        {timer.screen === 'presets' && <Presets />}
        {timer.screen === 'running' && <Countdown />}
        {timer.screen === 'ringing' && <Ringing />}
      </div>
    )
  }
}
