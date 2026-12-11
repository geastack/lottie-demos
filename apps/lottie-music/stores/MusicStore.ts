import { Store } from '@geastack/core'

export interface Track {
  title: string
  artist: string
  seconds: number
}

export const PLAYLIST: Track[] = [
  { title: 'Paper Lanterns', artist: 'Mara Lind', seconds: 228 },
  { title: 'Slow Tide', artist: 'The Harbour Lights', seconds: 252 },
  { title: 'Copper Sky', artist: 'Ottilie Rowe', seconds: 201 },
  { title: 'Northbound', artist: 'Kestrel Avenue', seconds: 275 },
  { title: 'Late Summer', artist: 'June Ashby', seconds: 177 },
]

// Checked a few times a second so the elapsed time never lags a whole second.
const TICK_MS = 250

// Elapsed time is read from the clock instead of counting ticks, so a late or
// skipped tick never slows the track down.
class MusicStore extends Store {
  index = 0
  playing = false
  // The phone is already partway into the first track when the watch opens.
  seconds = 72
  playedMs = 72_000
  startedAt = 0
  interval = 0

  play() {
    clearInterval(this.interval)
    this.startedAt = Date.now() - this.playedMs
    this.playing = true
    this.interval = setInterval(() => this.tick(), TICK_MS)
  }

  pause() {
    clearInterval(this.interval)
    this.playedMs = Date.now() - this.startedAt
    this.playing = false
  }

  next() {
    this.skip(1)
  }

  previous() {
    this.skip(PLAYLIST.length - 1)
  }

  // Changes track and starts it from the top, playing or paused as before.
  skip(step: number) {
    this.index = (this.index + step) % PLAYLIST.length
    this.seconds = 0
    this.playedMs = 0
    this.startedAt = Date.now()
  }

  tick() {
    const seconds = Math.floor((Date.now() - this.startedAt) / 1000)

    if (seconds >= PLAYLIST[this.index].seconds) {
      this.next()
      return
    }

    if (seconds !== this.seconds) this.seconds = seconds
  }
}

export const music = new MusicStore()
