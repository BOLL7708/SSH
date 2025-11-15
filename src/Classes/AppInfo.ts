import Soundtrack from '../Data/Soundtrack.ts'

export default class AppInfo {

    static parse(path: string): Soundtrack {
        try {
            const appInfoText = Deno.readTextFileSync(path)
            const jsonObject = JSON.parse(appInfoText)
            return new Soundtrack(jsonObject)
        } catch (e) {
            console.error(e)
        }
    }
}