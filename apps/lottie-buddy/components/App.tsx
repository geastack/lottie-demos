import { ReactiveComponent } from '@geastack/core'
import { buddy } from '../stores/BuddyStore'
import { Robot } from './Robot'
import './App.css'

export class App extends ReactiveComponent {
  template() {
    return (
      <div class="screen">
        <div class="stage">
          <span class="eyebrow">{buddy.status}</span>
          <Robot />
          <span class="mood">{buddy.mood}</span>
        </div>

        <div class="actions">
          <div class={buddy.activity === 'feed' ? 'action on' : 'action'} onClick={() => buddy.start('feed')}>
            Feed
          </div>
          <div class={buddy.activity === 'play' ? 'action on' : 'action'} onClick={() => buddy.start('play')}>
            Play
          </div>
          <div class={buddy.activity === 'sleep' ? 'action on' : 'action'} onClick={() => buddy.start('sleep')}>
            Sleep
          </div>
        </div>
      </div>
    )
  }
}
