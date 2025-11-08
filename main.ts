import {existsSync} from 'jsr:@std/fs/exists'
import {Steam} from 'npm:steamwebapi-ts'
import {SettingsUtils} from './src/Classes/SettingsUtils.ts'
import Library from './src/Classes/Library.ts'
import SteamMusicUtils from './src/Classes/SteamMusicUtils.ts'
import VdfParser from './src/Classes/VdfParser.ts'
import WebApi from './src/Classes/WebApi.ts'
import ValueUtils from './src/SharedUtils/ValueUtils.ts'

type TPromptOptions = {
    message: string
    checkValue: (value: any) => boolean
    defaultValue: string
    errorMessage: string
}

const printTitle = (title: string) => {
    console.log(`%c\n${title}`, 'text-decoration: underline;')
}
const printError = (message: string) => {
    if (ValueUtils.isNotBlank(message)) {
        console.log(`%c${message}`, 'color: red;')
    }
}
const promptUntilOk = ({
                           message,
                           checkValue,
                           defaultValue,
                           errorMessage
                       }: TPromptOptions) => {
    let value = ''
    while (value.length == 0) {
        value = prompt(message, defaultValue) ?? ''
        if (!checkValue(value)) {
            value = ''
            printError(errorMessage)
        }
    }
    return value
}

printTitle('Steam Soundtrack Harmonizer')
let libpath = SettingsUtils.get<string>('libpath')
if (!libpath || !existsSync(libpath)) {
    console.log('Please set the path to your libraryfolders.vdf file')
    libpath = promptUntilOk({
        message: 'Path:',
        checkValue: (path: string) => existsSync(path),
        defaultValue: '',
        errorMessage: ''
    })
    SettingsUtils.set('libpath', libpath)
} else {
    console.log(`Has: Library`)
}

let apikey = SettingsUtils.get<string>('apikey')
if (!apikey) {
    console.log('Please provide a Steam Web API key')
    apikey = promptUntilOk({
        message: 'ApiKey:',
        checkValue: (apikey: string) => ValueUtils.isNotBlank(apikey),
        defaultValue: '',
        errorMessage: ''
    })
    SettingsUtils.set('apikey', apikey)
} else {
    console.log('Has: API key')
}

let userid = SettingsUtils.get<string>('userid')
if (!userid) {
    console.log('Please provide your Steam userid')
    console.log('You can use: https://www.steamidfinder.com')
    console.log('Provide the steamID64 (Dec) value')
    userid = promptUntilOk({
        message: 'UserId:',
        checkValue: (userid: string) => ValueUtils.isNotBlank(userid),
        defaultValue: '',
        errorMessage: ''
    })
    SettingsUtils.set('userid', userid)
} else {
    console.log('Has: User ID')
}

let musicdb = SettingsUtils.get<string>('musicdb')
if (!musicdb) {
    const defaultMusicDb = 'C:\\Program Files (x86)\\Steam\\music\\_database\\musicdatabase_0016.db'
    console.log('Please set the path to your music database.')
    console.log(`A common place for it is: ${defaultMusicDb}`)
    musicdb = promptUntilOk({
        message: 'Path:',
        checkValue: (musicdb: string) => existsSync(musicdb),
        defaultValue: defaultMusicDb,
        errorMessage: ''
    })
    SettingsUtils.set('musicdb', musicdb)
} else {
    console.log('Has: Music Database')
}

const txt = await Deno.readTextFile('D:\\Google Drive\\-= BOLL7708 =-\\-= Resources =-\\SteamAppInfo\\SteamAppInfoParser\\bin\\Debug\\net9.0\\appinfo_text.vdf')
const appInfo = VdfParser.parse(txt)
console.log('APP_INFO_VDF', Object.keys(appInfo).length)

const steam = new Steam(apikey)
// steam.getOwnedGames(userid).then((games) => console.log(games)) // TODO: Works!
// steam.getAppInfo(3456630).then(game => console.log(game)) // TODO: Works, not all that useful data. Hmm.
// steam.getSchemaForGame(3456630).then(schema=>console.log(schema))


const library = new Library(libpath)
const installedSoundtracks = library.getInstalledSoundtracks()
const firstSoundtrack = SteamMusicUtils.getAlbum(1)
if (firstSoundtrack) {
    console.log({firstSoundtrack})
    const installed = Object.values(installedSoundtracks)
        .flat()
        .filter((st) => {
                return firstSoundtrack.albumdirectory.includes('wwaim_ost_mp3')
            }
        )
    console.log({installed})
}
