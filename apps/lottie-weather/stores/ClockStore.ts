import { Store } from '@geastack/core'

// Until the host sets the wall clock, the watch's Date counts up from 1970 at
// boot, so the face shows 10:09 plus the time since boot. The host sends local
// time encoded as UTC and the watch has no time zone, so getHours reads local
// time on both the watch and the web.
const SYNCED_AFTER_MS = 1600000000000
const FALLBACK_MS = (10 * 60 + 9) * 60000

class ClockStore extends Store {
  time = '10:09'

  start() {
    this.tick()
    setInterval(() => this.tick(), 1000)
  }

  tick() {
    const ms = Date.now()
    const now = new Date(ms > SYNCED_AFTER_MS ? ms : ms + FALLBACK_MS)
    const time = `${this.pad(now.getHours())}:${this.pad(now.getMinutes())}`

    if (time !== this.time) this.time = time
  }

  pad(n: number): string {
    return n < 10 ? `0${n}` : `${n}`
  }
}

export const clock = new ClockStore()
