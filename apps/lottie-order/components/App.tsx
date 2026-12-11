import { Lottie, ReactiveComponent } from '@geastack/core'
import check from '../animations/check.json'
import delivery from '../animations/delivery.json'
import pan from '../animations/pan.json'
import receipt from '../animations/receipt.json'
import { order } from '../stores/OrderStore'
import { Steps } from './Steps'
import './App.css'

// One food order, followed stage by stage. It moves on by itself every few
// seconds and a tap skips ahead. delivery.json draws and erases a scooter, a
// shop and a door in turn, so each segment draws one in and stops on it.
export class App extends ReactiveComponent {
  template() {
    return (
      <div class="screen">
        {!order.done && (
          <div class="tracker" onClick={() => order.next()}>
            <span class="eyebrow">Order #{order.number}</span>
            {order.stage === 0 && (
              <div class="stage">
                <Lottie class="hero" src={receipt} segment={[45, 180]} autoplay loop={false} />
                <span class="title">Order placed</span>
                <span class="detail">Bella Napoli has your order</span>
              </div>
            )}
            {order.stage === 1 && (
              <div class="stage">
                <Lottie class="hero" src={pan} autoplay loop />
                <span class="title">Being prepared</span>
                <span class="detail">The kitchen is cooking it now</span>
              </div>
            )}
            {order.stage === 2 && (
              <div class="stage">
                <Lottie class="hero" src={delivery} segment={[0, 30]} autoplay loop={false} />
                <span class="title">On the way</span>
                <span class="detail">Marco is 8 min away</span>
              </div>
            )}
            {order.stage === 3 && (
              <div class="stage">
                <Lottie
                  class="hero"
                  src={delivery}
                  segment={[105, 134]}
                  autoplay
                  loop={false}
                  subscriptions={{ complete: () => order.delivered() }}
                />
                <span class="title">Delivered</span>
                <span class="detail">Left at your door</span>
              </div>
            )}
            <Steps />
          </div>
        )}
        {order.done && (
          <div class="summary">
            <Lottie class="hero" src={check} autoplay loop={false} />
            <span class="title">Enjoy your meal</span>
            <span class="detail">Delivered at 12:41</span>
            <div class="button" onClick={() => order.reorder()}>
              Order again
            </div>
          </div>
        )}
      </div>
    )
  }
}
