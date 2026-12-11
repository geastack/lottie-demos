import { Lottie, type LottieSegment, ReactiveComponent } from '@geastack/core'
import check from '../animations/check.json'
import { CARD, PURCHASE, pay } from '../stores/PayStore'

// Every layer of the check ends at frame 48, so it stops on the last drawn frame.
const DRAW: LottieSegment = [0, 48]

// Done appears once the check has drawn, so the receipt is seen before it
// can be dismissed.
export class Paid extends ReactiveComponent {
  drawn = false

  template() {
    return (
      <div class="page">
        <span class="eyebrow">{CARD}</span>
        <Lottie
          class="check"
          src={check}
          segment={DRAW}
          autoplay
          loop={false}
          subscriptions={{ complete: () => (this.drawn = true) }}
        />
        <span class="title">Paid</span>
        <span class="detail">{PURCHASE}</span>
        <div class="actions">
          {this.drawn && (
            <div class="button" onClick={() => pay.reset()}>
              Done
            </div>
          )}
        </div>
      </div>
    )
  }
}
