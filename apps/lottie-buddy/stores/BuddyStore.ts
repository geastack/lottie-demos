import { Store } from '@geastack/core'

export type Activity = 'idle' | 'feed' | 'play' | 'sleep'

const awake = 'Pip is awake'

// What Pip says while busy, and the mood left once the animation ends.
const lines = {
  feed: { status: 'Pip is eating', mood: 'Yum, thank you', after: 'Full and happy' },
  play: { status: 'Pip is dancing', mood: 'Dance break', after: 'That was fun' },
  sleep: { status: 'Pip is asleep', mood: 'Shh, napping', after: 'Rested and ready' },
}

class BuddyStore extends Store {
  activity: Activity = 'idle'
  status = awake
  mood = "Hi, I'm Pip"

  start(activity: Exclude<Activity, 'idle'>) {
    if (activity === this.activity) return

    this.activity = activity
    this.status = lines[activity].status
    this.mood = lines[activity].mood
  }

  rest() {
    if (this.activity === 'idle') return

    this.mood = lines[this.activity].after
    this.activity = 'idle'
    this.status = awake
  }
}

export const buddy = new BuddyStore()
