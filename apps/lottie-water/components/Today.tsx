import { Lottie, type LottieHandle, ReactiveComponent } from '@geastack/core'
import glass from '../animations/glass.json'
import { GOAL, SCHEDULE, water } from '../stores/WaterStore'
import { Progress } from './Progress'

// The frame where the water stands at 0 to 8 glasses. The fill eases in and
// out, so the steps are not evenly spaced.
const LEVELS = [0, 16, 23, 29, 35, 41, 48, 55, 71]
// Each step plays over about half a second, whatever its length in frames.
const STEP_FRAMES = 30

// Today's count over a glass filled to match it. Adding a glass fills it one
// step; the last step hands over to the goal screen once it finishes.
export class Today extends ReactiveComponent {
  glass: LottieHandle | null = null

  show() {
    const level = LEVELS[water.glasses]
    this.glass?.playSegments([level, level + 1])
  }

  add() {
    if (water.glasses === GOAL) return

    water.add()
    const from = LEVELS[water.glasses - 1]
    const to = LEVELS[water.glasses]
    this.glass?.setSpeed((to - from) / STEP_FRAMES)
    this.glass?.playSegments([from, to + 1])
  }

  filled() {
    if (water.glasses === GOAL) water.reached = true
  }

  template() {
    return (
      <div class="page">
        <span class="eyebrow">Today</span>
        <Lottie
          class="glass"
          src={glass}
          lottieRef={this.glass}
          subscriptions={{ ready: () => this.show(), complete: () => this.filled() }}
        />
        <span class="title">
          {water.glasses} of {GOAL} glasses
        </span>
        <span class="detail">
          {water.glasses < GOAL ? `Next glass around ${SCHEDULE[water.glasses]}` : 'That was the last one'}
        </span>
        <Progress />
        <div class="button" onClick={() => this.add()}>
          Add a glass
        </div>
      </div>
    )
  }
}
