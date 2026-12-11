import { Store } from '@geastack/core'

export const CARD = 'Everyday card ·· 4021'
// The watch's baked fonts carry € but not £.
export const PURCHASE = '€3.40 at Corner Bakery'

// How long the bank takes to approve the payment.
const PROCESSING_MS = 1500

class PayStore extends Store {
  screen: 'ready' | 'processing' | 'paid' = 'ready'
  timer = 0

  // A tap on the watch stands in for the shop's card reader.
  tap() {
    clearTimeout(this.timer)
    this.screen = 'processing'
    this.timer = setTimeout(() => (this.screen = 'paid'), PROCESSING_MS)
  }

  reset() {
    clearTimeout(this.timer)
    this.screen = 'ready'
  }
}

export const pay = new PayStore()
