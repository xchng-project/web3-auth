import type {ConnectedWallet} from '@privy-io/react-auth'
import type {JsonRpcSigner} from 'ethers'
import type {ReactNode} from 'react'

export interface WalletContextType {
    chainId: number | null
    connected: boolean
    connectEmail: () => void
    connecting: boolean
    connectWallet: () => void
    disconnect: () => void
    initialized: boolean
    setChain: (chainId: WalletContextType['chainId']) => void
    signer: JsonRpcSigner | null
    wallet: ConnectedWallet | null
    walletAddress: string | null
}

export interface Web3AuthConfig {
    privyAppId: string
    privyClientId?: string
}

export type Web3AuthContextType = WalletContextType & {
    withWallet: (callback: Function, chainId?: WalletContextType['chainId']) => void
}

export interface Web3AuthProviderProps {
    children: ReactNode
}
