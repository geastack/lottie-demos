import { mount } from '@geastack/core'
import { App } from './components/App'
import { music } from './stores/MusicStore'

music.play()
mount(App)
