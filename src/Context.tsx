'use client'

import {createContext} from 'react'
import type {Web3AuthContextType} from './utils/types/index.js'

export const Web3AuthContext = createContext<Web3AuthContextType | undefined>(undefined)
