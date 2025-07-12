import {existsSync} from 'jsr:@std/fs@1'
import {TsConfigJson} from 'npm:type-fest@3.13.1/source/tsconfig-json.d.ts'
import LibraryFolder from '../Data/LibraryFolder.ts'
import Soundtrack from '../Data/Soundtrack.ts'
import FileUtils from '../DenoUtils/FileUtils.ts'
import {IDictionary} from '../SharedUtils/Dictionary.ts'
import VdfParser, {IVdf} from './VdfParser.ts'

export default class Library {
    #path: string
    constructor(path: string) {
        this.#path = path
        this.reloadLibrary()
    }

    #vdf: IVdf = {}
    reloadLibrary() {
        const str = FileUtils.loadTextFile(this.#path)
        this.#vdf = VdfParser.parse(str ?? '')
    }

    getLibraryFolders(): IDictionary<LibraryFolder> {
        const rootKey = 'libraryfolders'
        const result: IDictionary<LibraryFolder> = {}
        if(!Object.hasOwn(this.#vdf, rootKey) || this.#vdf[rootKey] == null) return {}
        for(const [key, value] of Object.entries(this.#vdf[rootKey])) {
            const lf = new LibraryFolder()
            lf.__apply(value ?? {})
            result[key] = lf
        }
        return result
    }

    getInstalledSoundtracks(): IDictionary<Soundtrack[]> {
        const rootKey = 'AppState'
        const result: IDictionary<Soundtrack[]> = {}
        const folders = this.getLibraryFolders()
        for(const [_id, folder] of Object.entries(folders)) {
            if(!result[folder.path]) result[folder.path] = []
            const root = `${folder.path}\\steamapps`
            for(const appId of Object.keys(folder.apps)) {
                const fileName= `${root}\\appmanifest_${appId}.acf`
                if(!existsSync(fileName)) continue
                const str = FileUtils.loadTextFile(fileName)
                if(!str) continue
                const vdf = VdfParser.parse(str)
                const st = new Soundtrack()
                st.__apply(vdf[rootKey] ?? {})
                if(st.UserConfig.highqualityaudio) result[folder.path].push(st)
            }
        }
        return result
    }
}