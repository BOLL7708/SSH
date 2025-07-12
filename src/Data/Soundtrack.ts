import Serializable from '../SharedUtils/Serializable.ts'

export default class Soundtrack extends Serializable {
    appid: string = ''
    name: string = ''
    installdir: string = ''
    SizeOnDisk: string = ''
    BytesToDownload: string = ''
    BytesDownloaded: string = ''
    UserConfig = {
        highqualityaudio: ''
    }
}