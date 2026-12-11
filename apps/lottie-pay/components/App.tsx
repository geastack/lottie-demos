import { ReactiveComponent } from '@geastack/core'
import { pay } from '../stores/PayStore'
import { Paid } from './Paid'
import { Processing } from './Processing'
import { Ready } from './Ready'
import './App.css'

// Paying at a shop counter: hold the watch to the reader, wait for the bank,
// see the receipt. Only one screen and one animation is mounted at a time.
export class App extends ReactiveComponent {
  template() {
    return (
      <div class="screen">
        {pay.screen === 'ready' && <Ready />}
        {pay.screen === 'processing' && <Processing />}
        {pay.screen === 'paid' && <Paid />}
      </div>
    )
  }
}
