import { ReactiveComponent } from '@geastack/core'
import { order } from '../stores/OrderStore'

// Four bars, one per stage, lit up to the current one.
export class Steps extends ReactiveComponent {
  template() {
    return (
      <div class="steps">
        <div class="step on" />
        <div class={order.stage >= 1 ? 'step on' : 'step'} />
        <div class={order.stage >= 2 ? 'step on' : 'step'} />
        <div class={order.stage >= 3 ? 'step on' : 'step'} />
      </div>
    )
  }
}
