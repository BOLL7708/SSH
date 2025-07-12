import ValueUtils from '../SharedUtils/ValueUtils.ts'

export interface IVdf {
    [key: string]: string | IVdf | null
}

export default class VdfParser {
    static readonly #singleWordRegex = /^\s*"([^"]*?)"\s*$/
    static readonly #startRegex = /^\s*{\s*$/
    static readonly #doubleWordRegex = /^\s*"([^"]*?)"\s+"([^"]*?)"\s*$/
    static readonly #endRegex = /^\s*}\s*$/

    static parse(text: string): IVdf {
        const lines = text.split(/\n/)
        const iterator = lines.values()

        const root: IVdf = {}
        const queue: IVdf[] = [root]

        let lineNum = 0
        let lineObj = iterator.next()
        let previousKey: string = ''
        while (!lineObj.done) {
            lineNum++
            const line = lineObj.value
            lineObj = iterator.next()
            if (ValueUtils.isEmpty(line)) {
                if(!lineObj.done) console.warn(`VDF: Line #${lineNum} of the vdf was empty`)
                continue
            }

            const currentObj = queue[0]
            if (!currentObj) {
                console.warn(`VDF: Parsing stopped at line #${lineNum} as queue was empty`)
                continue
            }

            const single = line.match(this.#singleWordRegex)
            if (single?.length == 2) {
                // We store the previous key here so we can fill this property with an object if that comes next.
                const key = single[1]
                currentObj[key] = null
                previousKey = key
                continue
            }

            const start = line.match(this.#startRegex)
            if (start) {
                // An object started, so we will the previous key with said object and enqueue it.
                const newObj: IVdf = {}
                currentObj[previousKey] = newObj
                queue.unshift(newObj)
                continue
            }

            const double = line.match(this.#doubleWordRegex)
            if (double?.length == 3) {
                // This is a standard value so we simply store it.
                const key = double[1]
                currentObj[key] = double[2]
                continue
            }

            const end = line.match(this.#endRegex)
            if (end) {
                // The object ended so we dequeue it.
                queue.shift()
                continue
            }

            console.warn(`VDF: Line #${lineNum} matched no valid option: ${line}`)
        }

        return root
    }
}