import ValueUtils from '../SharedUtils/ValueUtils.ts';
import { red, underline, bold } from "@std/fmt/colors";

export type TPromptOptions = {
    message: string
    checkValue: (value: unknown) => boolean
    defaultValue: string
    errorMessage: string
}

export default class ConsoleUtils {

    static printTitle(title: string) {
        console.log(underline(bold(`\n${title}`)))
    }

    static printError(message: string) {
        if (ValueUtils.isNotBlank(message)) {
            console.log(red(`${message}`))
        }
    }

    static promptUntilOk({
                             message,
                             checkValue,
                             defaultValue,
                             errorMessage
                         }: TPromptOptions) {
        let value = ''
        while (value.length == 0) {
            value = prompt(message, defaultValue) ?? ''
            if (!checkValue(value)) {
                value = ''
                this.printError(errorMessage)
            }
        }
        return value
    }
}

