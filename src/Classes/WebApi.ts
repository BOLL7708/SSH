import {Steam} from 'npm:steamwebapi-ts'

export default class WebApi {
    #api: Steam

    constructor(apikey: string) {
        this.#api = new Steam(apikey)
    }

    async getOwnedGames(userId: string) {
        const ownedGames = await this.#api.getOwnedGames(userId, true, true)
        console.log(ownedGames)
    }
}