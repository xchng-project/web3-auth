type StorageKeys = 'authType' | 'walletAddress'

const prefix = 'Web3Auth'
const hasWindows = typeof window !== 'undefined'

const safeGet = (key: string): string | null => {
    if (!hasWindows) {
        return null
    }

    const value = localStorage.getItem(key)
    return value === '' ? null : value
}

const safeSet = (key: string, value: string | number | null): void => {
    if (!hasWindows) {
        return
    }

    localStorage.setItem(key, value?.toString() || '')
}

export const getFromStorage = (key: StorageKeys): string | null => {
    return safeGet(`${prefix}:${key}`)
}


export const setToStorage = (key: StorageKeys, value: string | number | null): void => {
    safeSet(`${prefix}:${key}`, value)
}
