import { Lottie, type LottieSegment, ReactiveComponent } from '@geastack/core'
import check from '../animations/check.json'
import { GOAL, water } from '../stores/WaterStore'

// Every layer of the check ends at frame 48, so it stops on the last drawn frame.
const DRAW: LottieSegment = [0, 48]

export class Goal extends ReactiveComponent {
  template() {
    return (
      <div class="page">
        <span class="eyebrow">Today</span>
        <Lottie class="check" src={check} segment={DRAW} autoplay loop={false} />
        <span class="title">Goal reached</span>
        <span class="detail">{GOAL} glasses, about 2 litres</span>
        <div class="button" onClick={() => water.undo()}>
          Undo last glass
        </div>
      </div>
    )
  }
}
