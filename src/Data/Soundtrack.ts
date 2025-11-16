import Session from '../Classes/Session.ts'
import ValueUtils from '../SharedUtils/ValueUtils.ts'
import Constants from './Constants.ts'
import Depot from './Depot.ts'
import Disc from './Disc.ts'
import Track from './Track.ts'

export default class Soundtrack {
    constructor(appInfoData: object, manifestData: object[]) {
        const appinfo = appInfoData.KeyValues?.appinfo
        if (appinfo === undefined) return

        // CatalogNumber
        if (this.catalogNumber.length == 0) this.catalogNumber = appinfo.appid ?? ''

        // AlbumVersion
        this.albumVersion = appInfoData.ChangeNumber?.toString() ?? ''

        //region Config
        this.installDir = appinfo.config?.installdir ?? '' // TODO: Should be redundant when using DD
        // endregion

        //region Extended

        // Engineer
        const developer = appinfo.extended?.developer
        if (developer !== undefined) this.engineer.add(developer)

        // Producer
        const publisher = appinfo.extended?.publisher
        if (publisher !== undefined) this.producer.add(publisher)

        // ReleaseType
        this.releaseType = appinfo.extended?.isconverteddlc == '1'
            ? Constants.isConvertedDlc
            : Constants.isSoundtrack

        // endregion

        //region Common

        // Album
        this.album =
            appinfo.common?.name_localized?.english
            ?? appinfo.common?.name
            ?? ''

        // CatalogNumber
        if (this.catalogNumber.length == 0) this.catalogNumber = appinfo.common?.gameid ?? ''


        // Engineer, Producer
        let i = 0
        while (true) {
            const association = appinfo.common?.associations?.[i]
            if (association === undefined) break
            i++
            switch (association.type ?? '') {
                case 'developer':
                    const developer = association.name
                    if (developer != null) this.engineer.add(developer)
                    break
                case 'publisher':
                    const publisher = association.name
                    if (publisher != null) this.producer.add(publisher)
                    break
            }
        }

        // ReleaseDate
        let steamReleaseDate =
            appinfo.common?.original_release_date
            ?? appinfo.common?.steam_release_date
        if (steamReleaseDate === undefined) {
            // If we didn't get a release date, it might be a SKU that is included in the game purchase.
            // When this happens, we instead get the parent SKU release date.
            // TODO: Need to fill Session OR make a lookup that can access this data from Steam directly.
            const forAppId = appinfo.extended?.musicalbumforappid
            if (forAppId !== undefined) steamReleaseDate = Session.appReleaseDates[forAppId] ?? ''
        }
        if (steamReleaseDate !== undefined) {
            const timestamp = ValueUtils.ensureInt(steamReleaseDate)
            if (!isNaN(timestamp)) {
                const dt = new Date(timestamp * 1000)
                this.releaseDate = dt.toISOString().split('T')[0] ?? ''
            }
        }
        // endregion

        //region AlbumMetaData

        // AlbumArtist
        this.albumArtist = appinfo.albummetadata?.metadata?.artist?.english ?? ''

        // Composer
        this.composer = appinfo.albummetadata?.metadata?.composer?.english ?? ''

        // RecordLabel
        this.recordLabel = appinfo.albummetadata?.metadata?.label?.english ?? ''

        // Comment
        this.comment = appinfo.albummetadata?.metadata?.othercredits?.english ?? ''

        // Cover
        this.cover =
            appinfo.albummetadata?.cdn_assets?.album_cover_localized?.english
            ?? appinfo.albummetadata?.cdn_assets?.album_cover
            ?? ''

        // region Depots
        for (const [id, depot] of Object.entries(appinfo.depots ?? {})) {
            if (!isNaN(ValueUtils.ensureInt(id, NaN))) {
                const newDepot = new Depot()
                newDepot.id = id
                newDepot.gid = depot.manifests?.public?.gid ?? ''
                newDepot.hd = depot.config?.highqualityaudio == '1'
                this.depots.push(newDepot)
            }
        }
        for(const data of manifestData) {
        }

        // endregion

        // region Discs & Tracks
        i = 0
        while (true) {
            const track = appinfo.albummetadata?.tracks?.[i]
            if (track === undefined) break
            i++

            // DiscNumber
            const discNumber = track.discnumber ?? ''

            // Disc
            if (this.discs.find(v => v.originalDiscNumber == discNumber) === undefined) {
                // Cover
                let coverNumber = ValueUtils.ensureInt(discNumber, NaN)
                const ok = !isNaN(coverNumber)
                if (!ok) {
                    console.warn(`ERROR PARSING DISC NUMBER [${discNumber}] FOR ${CatalogNumber}`)
                    continue
                }
                coverNumber-- // Images are indexed from 0, discs from 1
                const cover = appinfo.albummetadata?.cdn_assets?.album_additional_images?.[coverNumber]?.image ?? ''
                const newDisc = new Disc(this)
                newDisc.originalDiscNumber = discNumber
                newDisc.cover = cover
                this.discs.push(newDisc)
            }

            const disc = this.discs.find(d => d.originalDiscNumber == discNumber)
            if (disc === undefined) {
                // TODO: This shouldn't really happen!
                console.warn(`ERROR: DISC ${discNumber} COULD NOT BE RETRIEVED FOR ${CatalogNumber}`)
                continue
            }

            // Track
            const trackNumber = track.tracknumber ?? ''
            const newTrack = new Track(disc)
            newTrack.originalTrackNumber = trackNumber
            newTrack.title =
                track.internationalname
                ?? track.originalname
                ?? ''
            disc.tracks.push(newTrack)
        }
        // endregion
    }

    // region System
    installDir: string = ''
    discs: Disc[] = []
    // endregion

    // region Meta
    composer: string = ''
    engineer: Set<string> = new Set()
    producer: Set<string> = new Set()
    albumArtist: string = ''
    album: string = ''
    albumVersion = ''

    get discTotal(): number {
        return this.discs.length
    }

    get trackTotal(): number {
        return this.discs.reduce((a, c) => {
        }, 0)
    }

    comment: string = ''
    releaseDate: string = ''
    catalogNumber: string = ''
    releaseType: string = ''
    recordLabel: string = ''

    get website(): string {
        return `https://store.steampowered.com/app/${this.catalogNumber}`
    }

    encodedBy: string = ''
    cover: string = ''

    depots: Depot[] = []

    // endregion
}