import { Lottie, ReactiveComponent } from '@geastack/core'
import card from '../animations/card.json'
import { CARD, pay } from '../stores/PayStore'

export class Ready extends ReactiveComponent {
  template() {
    return (
      <div class="page" onClick={() => pay.tap()}>
        <span class="eyebrow">{CARD}</span>
        <Lottie class="card" src={card} autoplay loop />
        <span class="title">Ready to pay</span>
        <span class="detail">Hold near the reader</span>
      </div>
    )
  }
}
