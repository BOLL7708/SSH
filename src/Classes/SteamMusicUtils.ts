import Sqlite from '../DenoUtils/Sqlite.ts'
import Log from '../SharedUtils/Log.ts'
import ValueUtils from '../SharedUtils/ValueUtils.ts'
import {SettingsUtils} from './SettingsUtils.ts'



export default class SteamMusicUtils {
    static #db = new Sqlite({
        name: 'SteamMusic',
        directory: ValueUtils.pathWithoutFile(SettingsUtils.get<string>('musicdb') ?? ''),
        filename: ValueUtils.fileFromPath(SettingsUtils.get<string>('musicdb') ?? ''),
        structure: {},
        loggingProxy: Log,
        readOnly: true
    })

    static getAllAlbums(): IAlbum[] {
        return this.#db.queryAll<IAlbum>({
            query: `SELECT * FROM localalbum;`,
            params: {}
        }) ?? []
    }

    static getAlbum(albumid: number): IAlbum|undefined {
        return this.#db.queryGet<IAlbum>({
            query: 'SELECT * FROM localalbum WHERE albumid = :albumid;',
            params: {albumid}
        })
    }

    static getAllTracks(): ITrack[] {
        return this.#db.queryAll<ITrack>({
            query: `SELECT * FROM localtrack;`,
            params: {}
        }) ?? []
    }

    static getTracksForAlbum(albumid: number): ITrack[] {
        return this.#db.queryAll<ITrack>({
            query: `SELECT * FROM localtrack WHERE trackalbum = :albumid;`,
            params: {albumid}
        }) ?? []
    }
}

export interface IAlbum {
    albumid: number
    albumdirectory: string
    albumname: string
    artistname: string
    albumsortname: string
    artistsortname: string
    trackcount: number
    discnumber: number
    multipleartist: number
    addedtime: number
}

export interface ITrack {
    trackid: number
    trackfile: string
    trackposition: number
    lasttouchedtime: number
    trackname: string
    albumname: string
    artistname: string
    albumartist: string
    trackyear: number
    tracktrack: number
    lengthinmilliseconds: number
    bitrate: number
    samplerate: number
    channels: number
    discnumber: number
    genre: string
    playcount: number
    lastplayedtime: number
    trackalbum: number
    trackartist: number
    trackalbumartist: number
    providescover: number
    coverurl: string
}