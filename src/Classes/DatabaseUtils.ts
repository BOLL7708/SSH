import Sqlite from '../DenoUtils/Sqlite.ts'
import Log from '../SharedUtils/Log.ts'
import ValueUtils from '../SharedUtils/ValueUtils.ts'

export class DatabaseUtils {
    static #db = new Sqlite({
        name: 'Settings',
        directory: './_db',
        filename: 'settings.sqlite',
        structure: {
            settings: [
                'CREATE TABLE IF NOT EXISTS settings (key TEXT NOT NULL, value TEXT NOT NULL);',
                'CREATE UNIQUE INDEX uidx_key ON settings(key);'
            ]
        },
        loggingProxy: Log
    })

    static set(key: string, value: any) {
        value = JSON.stringify(value)
        this.#db.queryRun({
            query: 'INSERT INTO settings (key, value) VALUES (:key, :value);',
            params: {key, value}
        })
    }
    static get<T>(key: string): T|undefined {
        const result = this.#db.queryGet<{value: string}>({
            query: 'SELECT value FROM settings WHERE key = :key;',
            params: {key}
        })
        return ValueUtils.safeJsonParse(result?.value)
    }

}