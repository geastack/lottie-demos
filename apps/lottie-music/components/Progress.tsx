import { ReactiveComponent } from '@geastack/core'
import { music, PLAYLIST } from '../stores/MusicStore'

// Matches the width of .line in App.css.
const LINE_PX = 224

function clock(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60

  return `${minutes}:${rest < 10 ? '0' : ''}${rest}`
}

function filled(seconds: number, total: number): `${number}px` {
  return `${Math.round((LINE_PX * seconds) / total)}px`
}

export class Progress extends ReactiveComponent {
  template() {
    return (
      <div class="progress">
        <div class="line">
          <div class="played" style={{ width: filled(music.seconds, PLAYLIST[music.index].seconds) }} />
        </div>
        <div class="times">
          <span>{clock(music.seconds)}</span>
          <span>{clock(PLAYLIST[music.index].seconds)}</span>
        </div>
      </div>
    )
  }
}
