import { ReactiveComponent } from '@geastack/core'
import { water } from '../stores/WaterStore'

// One mark per glass of the goal, lit up to today's count.
export class Progress extends ReactiveComponent {
  template() {
    return (
      <div class="progress">
        <div class={water.glasses >= 1 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 2 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 3 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 4 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 5 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 6 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 7 ? 'mark on' : 'mark'} />
        <div class={water.glasses >= 8 ? 'mark on' : 'mark'} />
      </div>
    )
  }
}
