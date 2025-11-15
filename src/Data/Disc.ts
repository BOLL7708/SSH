import Soundtrack from './Soundtrack.ts'
import Track from './Track.ts'

export default class Disc {
    constructor(parent: Soundtrack) {
        this.parent = parent
    }

    // region System
    parent: Soundtrack
    tracks: Track[] = []
    // endregion

    // region Meta
    artist: string[] = []

    get trackTotal(): number {
        return this.tracks.length
    }

    originalDiscNumber: string = ''

    get discNumber(): number {
        return parent.discs.findIndex(disc => disc === this)
    }

    cover: string = ''
    // endregion
}