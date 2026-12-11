import { Lottie, type LottieHandle, ReactiveComponent } from '@geastack/core'
import bars from '../animations/bars.json'
import { music, PLAYLIST } from '../stores/MusicStore'
import { Progress } from './Progress'
import './App.css'

// The track playing on the phone, with its controls. The bars move only while
// it plays.
export class App extends ReactiveComponent {
  bars: LottieHandle | null = null

  toggle() {
    if (music.playing) {
      music.pause()
      this.bars?.pause()
      return
    }

    music.play()
    this.bars?.play()
  }

  template() {
    return (
      <div class="screen">
        <Lottie class="bars" src={bars} lottieRef={this.bars} autoplay loop />
        <span class="eyebrow">{music.playing ? 'Now playing' : 'Paused'}</span>
        <span class="title">{PLAYLIST[music.index].title}</span>
        <span class="artist">{PLAYLIST[music.index].artist}</span>
        <Progress />
        <div class="controls">
          <div class="control skip" onClick={() => music.previous()}>
            «
          </div>
          <div class="control" onClick={() => this.toggle()}>
            {music.playing ? 'Pause' : 'Play'}
          </div>
          <div class="control skip" onClick={() => music.next()}>
            »
          </div>
        </div>
      </div>
    )
  }
}
