import { mount } from '@geastack/core'
import { App } from './components/App'
import { order } from './stores/OrderStore'

order.start()
mount(App)
