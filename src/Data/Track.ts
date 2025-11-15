export default class Track {

    constructor(parent: Disc) {
        this.#parent = parent
    }

    //region System

    #parent: Disc

    //endregion

    //region Meta
    title: string = ''
    #artist: string[] = []

    get artist(): string[] {
        if (this.#artist.Length > 0) return this.#artist
        if (this.#parent.artist.length > 0) return this.#parent.artist
        if (this.#parent.parent.albumArtist.length > 0) return [this.#parent.parent.albumArtist]
        return this.#artist
    }

    set artist(artist: string[]) {
        this.#artist = artist
    }

    get composer(): string {
        return this.#parent.parent.composer
    }

    get engineer(): string[] {
        return Object.values(this.#parent.parent.engineer)
    }

    get producer(): string[] {
        return Object.values(this.#parent.parent.producer)
    }

    get albumArtist(): string[] {
        return [this.#parent.parent.albumArtist]
    }

    get albumVersion(): string {
        return this.#parent.parent.albumVersion
    }

    // The genre of the music (e.g., Rock, Jazz). This is a multi-valued field and can help when browsing or creating genre-based playlists.
    genre: string = 'Soundtrack'

    // A special flag for various-artists albums. For a “Various Artists” compilation album, set this tag on all its tracks so Navidrome treats them as one album. In MP3/ID3 tagging, this is often labeled “Part of a Compilation” (technically the TCMP frame) which should be set to “1” (true). In FLAC/Vorbis tags, use a tag named COMPILATION with value “1”. Not all editors show this field explicitly, but many (like iTunes or Picard) will mark an album as a compilation for you if you specify it. If you can’t find this tag, simply ensuring Album Artist is “Various Artists” usually works, but using the compilation tag is a best practice.
    get compilation(): boolean { // TODO: Match on regular expression instead?
        return this.artist.contains(Constants.compilationArtist)
            || this.#parent.artist.contains(Constants.compilationArtist)
            || this.#parent.parent.albumArtist.contains(Constants.compilationArtist)
            || this.artist.Length > 1 || this.#parent.artist.length > 1 || this.#parent.parent.albumArtist.length > 1
    }

    get trackNumber(): number {
        return 1 + this.#parent.tracks.findIndex(t => t === this)
    }

    originalTrackNumber: string = ''

    get trackTotal(): number {
        return this.#parent.trackTotal
    }

    get discNumber(): number {
        this.#parent.discNumber
    }

    get discTotal(): number {
        return this.#parent.parent.discTotal
    }

    get comment(): string {
        return this.#parent.parent.comment
    }

    get yearDate(): string {
        return this.#parent.parent.releaseDate
    }

    get catalogNumber(): string {
        return this.#parent.parent.catalogNumber
    }

    get releaseType(): string {
        return this.#parent.parent.releaseType
    }

    get recordLabel(): string {
        return this.#parent.parent.recordLabel
    }

    get website(): string {
        return this.#parent.parent.website
    }

    // See: <a href="https://www.navidrome.org/docs/usage/tagging-guidelines/#album-art-handling">Album Art Handling</a>
    #cover: string = ''

    get cover(): string {
        if (this.#cover.length > 0) return this.#cover
        if (this.#parent.cover.length > 0) return this.#parent.cover
        if (this.#parent.parent.cover.length > 0) return this.#parent.parent.cover
        return this.#cover
    }

    set cover(cover: string) {
        this.#cover = cover
    }

//endregion

//region Files

    // Absolute path to the lossless file.
    // This might have to be filled in after doing things like extracting an .zip archive of .wav files.
    // This might not exist if the soundtrack did not ship with lossless files.
    sourcePathLossless: string = '' // TODO

    // Absolute path to the lossy file.
    // This might not exist if the soundtrack did not ship with lossy files.
    sourcePathLossy: string = '' // TODO

    // TODO: Built from meta data, make custom getter.
    targetFileName: string = ''

    #endregion

    isValid() { // TODO
        return this.title.length > 0
            && this.artist.length > 0
            && this.trackNumber > 0
    }
}