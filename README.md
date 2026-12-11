# GeaStack Lottie demos

Nine apps that play Lottie animations on a microcontroller. Each one is written in
TypeScript with the same `<Lottie>` API as lottie-react, and runs on the Waveshare
ESP32-S3 Touch AMOLED 2.06 watch (410 x 502). The recordings below come from the
watch-size simulator.

| | | |
|:---:|:---:|:---:|
| ![Weather](docs/gifs/weather.gif) | ![Breathe](docs/gifs/breathe.gif) | ![Home](docs/gifs/home.gif) |
| **[Weather](apps/lottie-weather)**<br>Now, tonight and tomorrow; tap to move on | **[Breathe](apps/lottie-breathe)**<br>One minute of guided breathing | **[Home](apps/lottie-home)**<br>Lights, lock, fan and heating tiles |
| ![Order](docs/gifs/order.gif) | ![Buddy](docs/gifs/buddy.gif) | ![Timer](docs/gifs/timer.gif) |
| **[Order](apps/lottie-order)**<br>A food order from kitchen to door | **[Buddy](apps/lottie-buddy)**<br>A small robot to feed, play with and put to bed | **[Timer](apps/lottie-timer)**<br>A kitchen or workout countdown with an alarm |
| ![Water](docs/gifs/water.gif) | ![Music](docs/gifs/music.gif) | ![Pay](docs/gifs/pay.gif) |
| **[Water](apps/lottie-water)**<br>Glasses of water toward a daily goal | **[Music](apps/lottie-music)**<br>Now playing, with play, pause and skip | **[Pay](apps/lottie-pay)**<br>Tap to pay at a shop counter |

## What each one shows

| App | Lottie features |
|---|---|
| Weather | `autoplay loop`, with only the visible forecast's animation mounted |
| Breathe | `playSegments`, `setDirection('reverse')` and `setSpeed` driven by a timer; a `complete` subscription |
| Home | `lottieRef` and `playSegments` to play an on or off segment per tap; nothing runs until touched |
| Order | Draw-on animations that play once, a looping one, and timed steps |
| Buddy | Switching clips and returning to idle on `complete` |
| Timer | A looping animation that pauses with the countdown, and an alarm that loops until dismissed |
| Water | `playSegments` and `setSpeed` to fill the glass one step per tap; `ready` restores today's level |
| Music | `play()` and `pause()` through `lottieRef`, following the player |
| Pay | A looping prompt, a spinner, then a check that draws once; `complete` reveals the Done button |

## How it works

```mermaid
flowchart LR
  A["Lottie JSON<br>(from LottieFiles or After Effects)"] --> B["Lottie Vite plugin<br>at build time"]
  B --> C["Compact draw program<br>embedded in the firmware"]
  C --> D["Native &lt;lottie&gt; element<br>on the watch"]
  B --> E["Canvas replay<br>in the browser"]
```

The app imports the JSON and writes the component the way it would on the web:

```tsx
import rocket from './animations/rocket.json'

<Lottie src={rocket} autoplay loop />
```

At build time the plugin traces the animation with lottie-web and writes a draw
program. The watch only replays that program and redraws the part of the screen
that changed. The browser plays the same program, so what you see in the simulator
is what runs on the device.

The compiler does not yet accept gradients, masks, mattes, images, text or
expressions; it says so at build time.

## Running

Lottie ships in `@geastack/core` 0.1.87 and `@geastack/targets` 0.2.15.

```bash
npm install
cd apps/lottie-weather
npx gea simulate --width 410 --height 502                    # in the browser
npx gea build --target esp32-s3-touch-amoled-2.06            # firmware
npx gea flash --board amoled                                 # onto the watch
```

## Licences

The code is MIT. The animations are free animations from
[LottieFiles](https://lottiefiles.com) under the
[Lottie Simple License](https://lottiefiles.com/page/license); each app lists its
files, sources and authors in `animations/CREDITS.md`.
