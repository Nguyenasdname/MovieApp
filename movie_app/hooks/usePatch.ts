import { useState } from "react"
import api from './api'

export const usePatch = () => {
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<Error | null>(null)

    const patchData = async <T = any>(endpoint: string, payload?: object): Promise<T> => {
        setLoading(true)
        try {
            const res = await api.patch(endpoint, payload)
            return res.data as T
        } catch (err) {
            setError(err instanceof Error ? err : new Error('An Error Occurred'))
            throw err
        } finally {
            setLoading(false)
        }
    }

    return { patchData, loading, error }
}