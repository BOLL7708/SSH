import ConsoleUtils from './src/Classes/ConsoleUtils.ts'
import DepotDownloader from './src/Classes/DepotDownloader.ts'
import ValueUtils from './src/SharedUtils/ValueUtils.ts'
import {cyan} from "@std/fmt/colors"

console.log("What the shit the below is doing nothing...")
ConsoleUtils.printTitle("Steam Soundtrack Harmonizer")

const appIdStr = ConsoleUtils.promptUntilOk({
    message: "Please supply a Steam app ID of a soundtrack to process:",
    checkValue: (value)=> !isNaN(parseInt(`${value}`)),
    defaultValue: "2336490",
    errorMessage: "The app ID needs to be an integer."
})
const appId = ValueUtils.ensureInt(appIdStr)

console.log(`Got an app ID to use: ${appId}`)

// Download files
console.log(cyan("=== DD: START ==="))
const downloadDone = await DepotDownloader.download(appId, (text)=>{
    let firstDone = false
    for(const line of text.split('\n').filter(line => line.trim().length > 0)) {
        if(!firstDone){
            console.log(cyan(line.trim()))
            firstDone = true
        } else {
            console.log(cyan(`\t${line.trim()}`))
        }
    }
})
console.log(cyan("=== DD: DONE ==="))

console.log(JSON.stringify(downloadDone, null, 2))

// Parse meta data

// Process media