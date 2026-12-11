import { mount } from '@geastack/core'
import { App } from './components/App'
import { clock } from './stores/ClockStore'

clock.start()
mount(App)
