import { Lottie, ReactiveComponent } from '@geastack/core'
import spinner from '../animations/spinner.json'
import { CARD, pay } from '../stores/PayStore'

export class Processing extends ReactiveComponent {
  template() {
    return (
      <div class="page">
        <span class="eyebrow">{CARD}</span>
        <Lottie class="spinner" src={spinner} autoplay loop />
        <span class="title">Processing</span>
        <span class="detail">Keep holding near the reader</span>
        <div class="button" onClick={() => pay.reset()}>
          Cancel
        </div>
      </div>
    )
  }
}
