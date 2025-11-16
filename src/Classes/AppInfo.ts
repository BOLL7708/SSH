import Soundtrack from '../Data/Soundtrack.ts'
import {IDepotDownloaderStatus} from './DepotDownloader.ts'

export default class AppInfo {

    static parse(status: IDepotDownloaderStatus): Soundtrack {
        try {
            const appInfoText = Deno.readTextFileSync(status.appInfoPath)
            const appInfoObject = JSON.parse(appInfoText)
            const manifestObjects = status.manifestPaths.map(path => JSON.parse(Deno.readTextFileSync(path)))
            return new Soundtrack(appInfoObject, manifestObjects)
        } catch (e) {
            console.error(e)
        }
    }
}