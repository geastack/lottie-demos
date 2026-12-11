import { Lottie, type LottieHandle, ReactiveComponent } from '@geastack/core'
import stopwatch from '../animations/stopwatch.json'
import { timer } from '../stores/TimerStore'

function clock(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60

  return `${minutes}:${rest < 10 ? '0' : ''}${rest}`
}

export class Countdown extends ReactiveComponent {
  watch: LottieHandle | null = null

  toggle() {
    if (timer.paused) {
      timer.resume()
      this.watch?.play()
      return
    }

    timer.pause()
    this.watch?.pause()
  }

  template() {
    return (
      <div class="page">
        <Lottie class="watch" src={stopwatch} lottieRef={this.watch} autoplay loop />
        <span class="eyebrow">{timer.label}</span>
        <span class={timer.paused ? 'digits paused' : 'digits'}>{clock(timer.seconds)}</span>
        <div class="actions">
          <div class="button" onClick={() => this.toggle()}>
            {timer.paused ? 'Resume' : 'Pause'}
          </div>
          <div class="button" onClick={() => timer.stop()}>
            Stop
          </div>
        </div>
      </div>
    )
  }
}
