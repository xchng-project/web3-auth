'use client'

import {useLogin, useLogout, usePrivy, useWallets} from '@privy-io/react-auth'
import {ethers} from 'ethers'
import {useCallback, useEffect, useState} from 'react'
import {setToStore} from '../store/index.js'
import {checkAuthType} from '../utils/functions.js'
import {getFromStorage, setToStorage} from '../utils/index.js'
import type {AuthType, WalletContextType} from '../utils/types/index.js'

interface Props {
    resetRequestQueue: () => void
}

export const useWalletLogic = ({resetRequestQueue}: Props): WalletContextType => {
    const {login} = useLogin()
    const {logout} = useLogout()
    const {authenticated} = usePrivy()
    const [authType, setAuthType] = useState<AuthType | null>(checkAuthType(getFromStorage('authType')))
    const [chainId, setChainId] = useState<WalletContextType['chainId']>(null)
    const [connected, setConnected] = useState<boolean>(false)
    const [connecting, setConnecting] = useState<boolean>(false)
    const [signer, setSigner] = useState<WalletContextType['signer']>(null)
    const [wallet, setWallet] = useState<WalletContextType['wallet']>(null)
    const [walletAddress, setWalletAddress] = useState<WalletContextType['walletAddress']>(null)
    const {ready, wallets} = useWallets()

    useEffect(() => {
        if (authenticated) {
            if (connecting) {
                setConnecting(false)
            }
            setAuthType('embedded')
        }
    }, [authenticated])
    useEffect(() => {
        if (authType !== checkAuthType(getFromStorage('authType'))) {
            setToStorage('authType', authType)
        }
    }, [authType])
    useEffect(() => {
        if (chainId && wallet) {
            const pos = wallet.chainId.indexOf(':') + 1
            if (chainId !== Number(wallet.chainId.substring(pos))) {
                wallet.switchChain(chainId)
            }
        }
    }, [chainId, wallet])
    useEffect(() => {
        setConnected(!!wallet)
        const newWallet = wallet?.address.toLowerCase() || null
        if (walletAddress !== newWallet) {
            // wallet changed

            if (walletAddress !== null) {
                resetRequestQueue()
            }
            setToStorage('walletAddress', newWallet)
            setWalletAddress(newWallet)
        }
        const pos: number = wallet ? wallet.chainId.indexOf(':') : -1
        let chain: WalletContextType['chainId'] = wallet && pos >= 0 ? Number(wallet.chainId.substring(pos + 1)) : null
        if (chain && isNaN(chain)) {
            chain = null
        }
        if (chain !== chainId) {
            setChainId(chain)
        }
        if (chain && wallet) {
            wallet.getEthereumProvider().then(prov => {
                const provider = new ethers.BrowserProvider(prov)
                setToStore('provider', provider)
                provider.getSigner().then(signer => setSigner(signer))
            })
        } else {
            setToStore('provider', null)
            setSigner(null)
        }
    }, [wallet])
    useEffect(() => {
        if (!ready) {
            return
        }

        if (!wallets.length || !authType || (!authenticated && authType === 'embedded')) {
            setWallet(null)
            if (authType) {
                setAuthType(null)
            }
            return
        }

        for (const item of wallets) {
            if (item.connectorType === authType) {
                if (item.address !== wallet?.address) {
                    setWallet(item)
                }
                return
            }
        }

        setWallet(null)
    }, [authenticated, authType, ready, wallets])

    const connectEmail = useCallback(() => {
        setConnecting(true)
        login()
    }, [login])
    const connectWallet = useCallback(() => {
        if (typeof window === 'undefined' || !window.ethereum) {
            return
        }

        setConnecting(true)
        setAuthType('injected')
        if (!wallets.length) {
            try {
                window.ethereum.request({
                    method: "eth_requestAccounts",
                }).finally(() => setConnecting(false))
            } catch (e) {
                setConnecting(false)
            }
        } else {
            setConnecting(false)
        }
    }, [wallets])
    const disconnect = useCallback(() => {
        if (authType === 'embedded') {
            logout()
        } else if (wallet) {
            wallet.disconnect()
        }
        setAuthType(null)
    }, [authType, logout, wallet])

    return {
        chainId,
        connected,
        connectEmail,
        connecting,
        connectWallet,
        disconnect,
        initialized: ready,
        setChain: setChainId,
        signer,
        wallet,
        walletAddress,
    }
}
