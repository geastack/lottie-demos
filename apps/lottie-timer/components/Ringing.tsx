import { Lottie, ReactiveComponent } from '@geastack/core'
import alarm from '../animations/alarm.json'
import { timer } from '../stores/TimerStore'

export class Ringing extends ReactiveComponent {
  template() {
    return (
      <div class="page">
        <Lottie class="alarm" src={alarm} autoplay loop />
        <span class="eyebrow">{timer.label}</span>
        <span class="title">Time's up</span>
        <div class="button wide" onClick={() => timer.stop()}>
          Done
        </div>
      </div>
    )
  }
}
