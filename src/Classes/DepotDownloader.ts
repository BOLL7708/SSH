export interface IDepotDownloaderStatus extends Deno.CommandStatus {
    appInfoPath: string
    manifestPaths: string[]
}

export default class DepotDownloader {
    private static BIN_DIR = ''
    public static WORK_DIR = ''
    private static USERNAME = ''
    private static CONFIG_DIR = '.DepotDownloader'

    static async download(appId: string, stdOut: (text: string) => void): Promise<IDepotDownloaderStatus> {
        const cwd = this.BIN_DIR.replaceAll('\\', '/')
        const exePath = `./DepotDownloader.exe`
        const workDir = this.WORK_DIR.replaceAll('\\', '/') + `/${appId}`

        const cmd = new Deno.Command(
            exePath,
            {
                args: [
                    '-app', appId,
                    '-dir', workDir,
                    '-username', this.USERNAME,
                    '-remember-password',
                    '-validate',
                    '-all-archs',
                    '-all-languages',
                    '-all-platforms',
                    '-manifest-json',
                    '-appinfo-json'
                ],
                cwd,
                stdout: 'piped'
            }
        )

        const child = cmd.spawn()
        const decoder = new TextDecoder()
        const stdOutDone = (async () => {
            for await (const chunk of child.stdout) {
                const text = decoder.decode(chunk)
                if (text.trim().length > 0) stdOut(text)
            }
        })()
        await stdOutDone

        const configDir = `${workDir}/${this.CONFIG_DIR}`
        const configDirContents = Deno.readDirSync(configDir)
        const status: IDepotDownloaderStatus = await child.status
        for (const dirEntry of configDirContents) {
            if (dirEntry.isFile) {
                if (dirEntry.name.startsWith('appinfo')) {
                    status.appInfoPath = `${configDir}/${dirEntry.name}`
                } else if (dirEntry.name.startsWith('manifest')) {
                    status.manifestPaths ??= []
                    status.manifestPaths.push(`${configDir}/${dirEntry.name}`)
                }
            }
        }

        return child.status
    }
}