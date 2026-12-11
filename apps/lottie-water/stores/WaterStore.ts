import { Store } from '@geastack/core'

export const GOAL = 8

// When each glass is due, spread over the waking day.
export const SCHEDULE = ['08:00', '10:00', '12:00', '13:30', '15:30', '17:00', '18:30', '20:00']

class WaterStore extends Store {
  glasses = 4
  reached = false

  add() {
    this.glasses++
  }

  undo() {
    this.glasses--
    this.reached = false
  }
}

export const water = new WaterStore()
