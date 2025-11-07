import { useState } from "react"
import api from './api'

export const usePost = () => {
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<Error | null>(null)

    const postData = async <T = any>(endpoint: string, payload: object): Promise<T> => {
        setLoading(true)
        try {
            const res = await api.post(endpoint, payload)
            return res.data as T
        } catch (err) {
            setError(err instanceof Error ? err : new Error('An Error Occurred'))
            throw err
        } finally {
            setLoading(false)
        }
    }

    return { postData, loading, error }
}