import { Lottie, ReactiveComponent } from '@geastack/core'
import feed from '../animations/feed.json'
import idle from '../animations/idle.json'
import play from '../animations/play.json'
import sleep from '../animations/sleep.json'
import { buddy } from '../stores/BuddyStore'

// One animation on screen at a time. Each activity plays a set number of
// loops, then its complete event brings the idle loop back.
export class Robot extends ReactiveComponent {
  template() {
    return (
      <div class="robot">
        {buddy.activity === 'idle' && <Lottie class="anim" src={idle} autoplay loop />}
        {buddy.activity === 'feed' && (
          <Lottie class="anim" src={feed} autoplay loop={false} subscriptions={{ complete: () => buddy.rest() }} />
        )}
        {buddy.activity === 'play' && (
          <Lottie class="anim" src={play} autoplay loop={1} subscriptions={{ complete: () => buddy.rest() }} />
        )}
        {buddy.activity === 'sleep' && (
          <Lottie class="anim" src={sleep} autoplay loop={2} subscriptions={{ complete: () => buddy.rest() }} />
        )}
      </div>
    )
  }
}
