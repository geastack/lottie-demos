import { Store } from '@geastack/core'

// How long each stage stays up before the tracker moves on, in milliseconds.
// Delivered has no entry: it ends when its animation completes.
const DURATIONS = [4000, 5000, 5000]
const DELIVERED = 3

class OrderStore extends Store {
  number = 4821
  stage = 0
  done = false
  timer = 0

  start() {
    this.stage = 0
    this.done = false
    this.schedule()
  }

  next() {
    clearTimeout(this.timer)

    if (this.stage === DELIVERED) {
      this.done = true
      return
    }

    this.stage++
    this.schedule()
  }

  // Gives the delivered line a moment on screen before the summary replaces it.
  delivered() {
    this.timer = setTimeout(() => (this.done = true), 1500)
  }

  reorder() {
    this.number++
    this.start()
  }

  schedule() {
    if (this.stage === DELIVERED) return

    this.timer = setTimeout(() => this.next(), DURATIONS[this.stage])
  }
}

export const order = new OrderStore()
