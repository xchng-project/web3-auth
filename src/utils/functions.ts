import {AUTH_TYPES} from './index.js'
import type {AuthType} from './types/index.js'

export const checkAuthType = (type: any): AuthType | null => {
    return AUTH_TYPES.includes(type) ? type : null
}
