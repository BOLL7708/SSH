import {cyan} from '@std/fmt/colors'
import AppInfo from './src/Classes/AppInfo.ts'
import ConsoleUtils from './src/Classes/ConsoleUtils.ts'
import DepotDownloader from './src/Classes/DepotDownloader.ts'
import ValueUtils from './src/SharedUtils/ValueUtils.ts'

console.log('What the shit the below is doing nothing...')
ConsoleUtils.printTitle('Steam Soundtrack Harmonizer')

const appIdStr = ConsoleUtils.promptUntilOk({
    message: 'Please supply a Steam app ID of a soundtrack to process:',
    checkValue: (value) => !isNaN(parseInt(`${value}`)),
    defaultValue: '1310460',
    errorMessage: 'The app ID needs to be an integer.'
})
const appId = ValueUtils.ensureInt(appIdStr)

console.log(`Got an app ID to use: ${appId}`)

// Download files
console.log(cyan('=== DD: START ==='))
const downloadStatus = await DepotDownloader.download(appId, (text) => {
    let firstDone = false
    for (const line of text.split('\n').filter(line => line.trim().length > 0)) {
        if (!firstDone) {
            console.log(cyan(line.trim()))
            firstDone = true
        } else {
            // console.log(cyan(`\t${line.trim()}`))
        }
    }
})
console.log(cyan('=== DD: DONE ==='))

try {
    const soundtrack = AppInfo.parse(downloadStatus.appInfoPath)
    console.log(soundtrack)
} catch (e) {
    console.error(e)
}

// Parse meta data

// Process media