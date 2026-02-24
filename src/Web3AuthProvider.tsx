'use client'

import {PrivyProvider} from '@privy-io/react-auth'
import {getFromConfig} from './index.js'
import {Provider} from './Provider.js'
import type {Web3AuthProviderProps} from './utils/types/index.js'

const Web3AuthProvider = ({children}: Web3AuthProviderProps) => {
    return <PrivyProvider appId={getFromConfig('privyAppId')} clientId={getFromConfig('privyClientId')}>
        <Provider>{children}</Provider>
    </PrivyProvider>
}

export default Web3AuthProvider
