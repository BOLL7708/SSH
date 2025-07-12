import {existsSync} from 'jsr:@std/fs/exists'
import {Steam} from 'npm:steamwebapi-ts'
import {DatabaseUtils} from './src/Classes/DatabaseUtils.ts'
import Library from './src/Classes/Library.ts'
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
    if(ValueUtils.isNotBlank(message)) {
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
let libpath = DatabaseUtils.get<string>('libpath')
if (!libpath || !existsSync(libpath)) {
    console.log('Please set the path to your libraryfolders.vdf file')
    libpath = promptUntilOk({
        message: 'Path:',
        checkValue: (path: string) => existsSync(path),
        defaultValue: '',
        errorMessage: ''
    })
    DatabaseUtils.set('libpath', libpath)
} else {
    console.log(`Has: Library`)
}

let apikey = DatabaseUtils.get<string>('apikey')
if (!apikey) {
    console.log('Please provide a Steam Web API key')
    apikey = promptUntilOk({
        message: 'ApiKey:',
        checkValue: (apikey: string) => ValueUtils.isNotBlank(apikey),
        defaultValue: '',
        errorMessage: ''
    })
    DatabaseUtils.set('apikey', apikey)
} else {
    console.log('Has: API key')
}

let userid = DatabaseUtils.get<string>('userid')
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
    DatabaseUtils.set('userid', userid)
} else {
    console.log('Has: User ID')
}

const steam = new Steam(apikey)
// steam.getOwnedGames(userid).then((games) => console.log(games)) // TODO: Works!
// steam.getAppInfo(3456630).then(game => console.log(game)) // TODO: Works, not all that useful data. Hmm.
// steam.getSchemaForGame(3456630).then(schema=>console.log(schema))


const library = new Library(libpath)
// console.log(library.getInstalledSoundtracks())


