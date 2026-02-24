'use client'

import {useContext} from 'react'
import {Web3AuthContext} from '../Context.js'

export const useWeb3Auth = () => {
    const context = useContext(Web3AuthContext)
    if (!context) {
        throw new Error('useSettings must be used within an MyshchProvider')
    }

    return context
}
