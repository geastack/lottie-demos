import { Lottie, type LottieHandle, type LottieSegment, ReactiveComponent } from '@geastack/core'
import breath from '../animations/breath.json'
import check from '../animations/check.json'
import './App.css'

const BREATHS = 6
const IN_MS = 4000
const OUT_MS = 6000

// The flower opens over frames 0 to 240, four seconds at 60 fps. Breathing out
// plays the same frames backwards, slowed to fill six seconds.
const OPEN: LottieSegment = [0, 240]
const BLOOM: LottieSegment = [239, 240]

export class App extends ReactiveComponent {
  flower: LottieHandle | null = null
  screen: 'start' | 'session' | 'done' = 'start'
  breath = 1
  inhaling = true
  settled = false
  timer = 0

  start() {
    this.breath = 1
    this.inhaling = true
    this.screen = 'session'
  }

  stop() {
    clearTimeout(this.timer)
    this.screen = 'start'
  }

  // Runs from the flower's ready event: its handle only works once loaded.
  breatheIn() {
    this.inhaling = true
    this.flower?.setSpeed(1)
    this.flower?.setDirection('forward')
    this.flower?.playSegments(OPEN)
    this.timer = setTimeout(() => this.breatheOut(), IN_MS)
  }

  breatheOut() {
    this.inhaling = false
    this.flower?.setSpeed(IN_MS / OUT_MS)
    this.flower?.setDirection('reverse')
    this.flower?.playSegments(OPEN)
    this.timer = setTimeout(() => this.next(), OUT_MS)
  }

  next() {
    if (this.breath === BREATHS) {
      this.settled = false
      this.screen = 'done'
      return
    }

    this.breath++
    this.breatheIn()
  }

  template() {
    return (
      <div class="screen">
        {this.screen === 'start' && (
          <div class="page">
            <Lottie class="preview" src={breath} segment={BLOOM} />
            <span class="eyebrow">Breathe</span>
            <span class="title">Take one minute</span>
            <span class="hint">In for four, out for six</span>
            <div class="actions">
              <div class="button" onClick={() => this.start()}>
                Start
              </div>
            </div>
          </div>
        )}
        {this.screen === 'session' && (
          <div class="page" onClick={() => this.stop()}>
            <Lottie
              class="flower"
              src={breath}
              lottieRef={this.flower}
              subscriptions={{ ready: () => this.breatheIn() }}
            />
            <span class="eyebrow">
              Breath {this.breath} of {BREATHS}
            </span>
            <span class="phase">{this.inhaling ? 'Breathe in' : 'Breathe out'}</span>
            <span class="hint">Tap to stop</span>
          </div>
        )}
        {this.screen === 'done' && (
          <div class="page">
            <Lottie class="check" src={check} autoplay subscriptions={{ complete: () => (this.settled = true) }} />
            <span class="eyebrow">Session complete</span>
            <span class="title">Six calm breaths</span>
            <div class="actions">
              {this.settled && (
                <div class="button" onClick={() => (this.screen = 'start')}>
                  Done
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }
}
