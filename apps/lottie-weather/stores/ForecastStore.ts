import { Store } from '@geastack/core'

// 0 is now, 1 tonight, 2 tomorrow.
class ForecastStore extends Store {
  period = 0

  next() {
    this.period = (this.period + 1) % 3
  }
}

export const forecast = new ForecastStore()
