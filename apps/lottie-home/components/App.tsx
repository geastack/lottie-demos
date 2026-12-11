import { Lottie, type LottieHandle, type LottieSegment, ReactiveComponent } from '@geastack/core'
import fan from '../animations/fan.json'
import heat from '../animations/heat.json'
import lamp from '../animations/lamp.json'
import lock from '../animations/lock.json'
import './App.css'

// Frame ranges inside each file, end exclusive. Every device starts in the
// state its first frame shows, so nothing needs seeking on mount.
const LIGHTS_ON: LottieSegment = [0, 14]
const LIGHTS_OFF: LottieSegment = [64, 74]
const DOOR_UNLOCK: LottieSegment = [12, 30]
const DOOR_LOCK: LottieSegment = [56, 68]
const FAN_ON: LottieSegment = [0, 53]
// The spin-down stops just short of a full turn, so it finishes on frame 0.
const FAN_OFF: LottieSegment[] = [
  [52, 80],
  [0, 1],
]
// The chevrons peak near frame 96 and repeat every 180 frames, so frame 180
// matches frame 0.
const HEATING_ON: LottieSegment = [0, 97]
const HEATING_OFF: LottieSegment = [96, 181]

// Four smart-home controls. A tap flips the device and plays the matching
// segment once; nothing animates until then.
export class App extends ReactiveComponent {
  lamp: LottieHandle | null = null
  lock: LottieHandle | null = null
  fan: LottieHandle | null = null
  heat: LottieHandle | null = null
  lightsOn = false
  doorLocked = true
  fanOn = false
  heatingOn = false

  toggleLights() {
    this.lightsOn = !this.lightsOn
    this.lamp?.playSegments(this.lightsOn ? LIGHTS_ON : LIGHTS_OFF)
  }

  toggleDoor() {
    this.doorLocked = !this.doorLocked
    this.lock?.playSegments(this.doorLocked ? DOOR_LOCK : DOOR_UNLOCK)
  }

  toggleFan() {
    this.fanOn = !this.fanOn
    this.fan?.playSegments(this.fanOn ? [FAN_ON] : FAN_OFF)
  }

  toggleHeating() {
    this.heatingOn = !this.heatingOn
    this.heat?.playSegments(this.heatingOn ? HEATING_ON : HEATING_OFF)
  }

  template() {
    return (
      <div class="screen">
        <span class="eyebrow">Home</span>
        <span class="title">Downstairs</span>

        <div class="row">
          <div class="tile" onClick={() => this.toggleLights()}>
            <Lottie class="anim lamp" src={lamp} lottieRef={this.lamp} />
            <span class="name">Lights</span>
            <span class={this.lightsOn ? 'state active' : 'state'}>{this.lightsOn ? 'On' : 'Off'}</span>
          </div>
          <div class="tile" onClick={() => this.toggleDoor()}>
            <Lottie class="anim" src={lock} lottieRef={this.lock} />
            <span class="name">Front door</span>
            <span class={this.doorLocked ? 'state' : 'state alert'}>{this.doorLocked ? 'Locked' : 'Unlocked'}</span>
          </div>
        </div>

        <div class="row">
          <div class="tile" onClick={() => this.toggleFan()}>
            <Lottie class="anim fan" src={fan} lottieRef={this.fan} />
            <span class="name">Ceiling fan</span>
            <span class={this.fanOn ? 'state active' : 'state'}>{this.fanOn ? 'On' : 'Off'}</span>
          </div>
          <div class="tile" onClick={() => this.toggleHeating()}>
            <Lottie class="anim heat" src={heat} lottieRef={this.heat} />
            <span class="name">Heating</span>
            <span class={this.heatingOn ? 'state active' : 'state'}>{this.heatingOn ? 'Heating to 21°' : 'Off'}</span>
          </div>
        </div>
      </div>
    )
  }
}
