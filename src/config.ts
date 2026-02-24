import {Web3AuthConfig} from './utils/types/index.js'

let config: Web3AuthConfig | null = null

export const initWeb3Auth = (cfg: Web3AuthConfig) => {
    const requiredKeys: (keyof Web3AuthConfig)[] = ['privyAppId']
    for (const key of requiredKeys) {
        if (!cfg[key] || cfg[key] === '') {
            throw new Error(`Web3Auth initializing error. ${key} is required`)
        }
    }
    config = {...cfg}
}

export const getFromConfig = <T extends keyof Web3AuthConfig>(key: T): Web3AuthConfig[T] => {
    if (!config) {
        throw new Error('Web3Auth not initialized')
    }

    return config[key]
}
