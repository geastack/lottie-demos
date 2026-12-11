import { ReactiveComponent } from '@geastack/core'
import { water } from '../stores/WaterStore'
import { Goal } from './Goal'
import { Today } from './Today'
import './App.css'

// A day's water, one glass at a time. Only one screen and one animation is
// mounted at a time.
export class App extends ReactiveComponent {
  template() {
    return (
      <div class="screen">
        {!water.reached && <Today />}
        {water.reached && <Goal />}
      </div>
    )
  }
}
