'use client'

import {useEffect, useMemo, useRef, useState} from 'react'
import {Web3AuthContext} from './Context.js'
import {useWalletLogic} from './hooks/UseWalletLogic.js'
import {setToStore} from './store/app.js'
import type {WalletContextType, Web3AuthContextType, Web3AuthProviderProps} from './utils/types/index.js'

export const Provider = ({children}: Web3AuthProviderProps) => {
    const walletQueue = useRef<Function[]>([])
    const [changeChain, setChangeChain] = useState<WalletContextType['chainId']>(null)
    const [walletQueueChanged, setWalletQueueChanged] = useState<boolean>(false)
    const resetRequestQueue = () => {
        if (!walletQueueChanged) {
            setWalletQueueChanged(true)
        }
        walletQueue.current = []
    }
    const withWallet = async (callback: Function, chainId?: WalletContextType['chainId']): Promise<void> => {
        if (chainId) {
            setChangeChain(chainId)
        }
        if (!wallet.wallet || chainId !== wallet.chainId) {
            walletQueue.current.push(callback)
            setWalletQueueChanged(true)
        } else {
            callback()
        }
    }

    const wallet = useWalletLogic({resetRequestQueue})

    // withWallet() queue useEffect
    useEffect(() => {
        if (walletQueueChanged) {
            setWalletQueueChanged(false)
        }
        // queue is empty
        if (!walletQueue.current.length) {
            return
        }

        // connect wallet if not connected
        if (!wallet.wallet) {
            return
        }

        // waiting signer
        if (!wallet.signer) {
            return
        }

        // check current network
        if (changeChain) {
            if (changeChain !== wallet.chainId) {
                wallet.setChain(changeChain)
            }
            setChangeChain(null)
        }

        // sending requests
        const q = [...walletQueue.current]
        walletQueue.current = []
        q.forEach((cb) => cb())
    }, [changeChain, walletQueueChanged, wallet.chainId, wallet.connecting, wallet.signer, wallet.wallet])

    const contextValue: Web3AuthContextType = useMemo(() => {
        setToStore('chainId', wallet.chainId)
        setToStore('initialized', wallet.initialized)
        setToStore('signer', wallet.signer)
        setToStore('wallet', wallet.wallet)
        setToStore('walletAddress', wallet.walletAddress)
        setToStore('withWallet', withWallet)

        return {
            ...wallet,
            withWallet,
        }
    }, [wallet])

    return <Web3AuthContext.Provider value={contextValue}>
        {children}
    </Web3AuthContext.Provider>
}
