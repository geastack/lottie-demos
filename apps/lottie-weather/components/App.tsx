import { ReactiveComponent } from '@geastack/core'
import { clock } from '../stores/ClockStore'
import { forecast } from '../stores/ForecastStore'
import { Forecast } from './Forecast'
import './App.css'

// The time, then one forecast at a time; a tap anywhere shows the next one.
export class App extends ReactiveComponent {
  template() {
    return (
      <div class="screen" onClick={() => forecast.next()}>
        <span class="time">{clock.time}</span>
        <Forecast />
        <div class="pager">
          <span class={forecast.period === 0 ? 'dot dot-active' : 'dot'} />
          <span class={forecast.period === 1 ? 'dot dot-active' : 'dot'} />
          <span class={forecast.period === 2 ? 'dot dot-active' : 'dot'} />
        </div>
      </div>
    )
  }
}
