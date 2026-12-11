import { Lottie, ReactiveComponent } from '@geastack/core'
import rain from '../animations/rain.json'
import storm from '../animations/storm.json'
import sun from '../animations/sun.json'
import { forecast } from '../stores/ForecastStore'

// One block per period, so only the shown animation is mounted and playing.
export class Forecast extends ReactiveComponent {
  template() {
    return (
      <div class="forecast">
        {forecast.period === 0 && (
          <div class="period">
            <span class="eyebrow">Now · Istanbul</span>
            <div class="card">
              <Lottie class="icon" src={rain} autoplay loop />
              <div class="reading">
                <span class="temp">11°</span>
                <span class="label">Light rain</span>
                <span class="detail">Feels like 8°</span>
              </div>
            </div>
          </div>
        )}
        {forecast.period === 1 && (
          <div class="period">
            <span class="eyebrow">Tonight · Istanbul</span>
            <div class="card">
              <Lottie class="icon" src={storm} autoplay loop />
              <div class="reading">
                <span class="temp">8°</span>
                <span class="label">Thunderstorms</span>
                <span class="detail">Rain 90%</span>
              </div>
            </div>
          </div>
        )}
        {forecast.period === 2 && (
          <div class="period">
            <span class="eyebrow">Tomorrow · Istanbul</span>
            <div class="card">
              <Lottie class="icon" src={sun} autoplay loop />
              <div class="reading">
                <span class="temp">14°</span>
                <span class="label">Sunny</span>
                <span class="detail">Low 6°</span>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }
}
