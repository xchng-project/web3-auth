import type {Provider} from 'ethers'
import type {WalletContextType, Web3AuthContextType} from '../utils/types/index.js'

export interface AppStore {
    chainId: WalletContextType['chainId']
    initialized: WalletContextType['initialized']
    provider: Provider | null
    signer: WalletContextType['signer']
    wallet: WalletContextType['wallet']
    walletAddress: WalletContextType['walletAddress']
    withWallet: Web3AuthContextType['withWallet']
}

const store: AppStore = {
    chainId: null,
    initialized: false,
    provider: null,
    signer: null,
    wallet: null,
    walletAddress: null,
    withWallet: () => {},
}

export const getAppStore = (): AppStore => (store)

export const getFromStore = <K extends keyof AppStore>(key: K): AppStore[K] => (store[key])

export const setToStore = <K extends keyof AppStore>(key: K, value: AppStore[K]) => {
    store[key] = value
}
