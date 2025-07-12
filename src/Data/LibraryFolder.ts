import {IStringDictionary} from '../SharedUtils/Dictionary.ts'
import Serializable from '../SharedUtils/Serializable.ts'

export default class LibraryFolder extends Serializable {
    path: string = ''
    apps: IStringDictionary = {}
}