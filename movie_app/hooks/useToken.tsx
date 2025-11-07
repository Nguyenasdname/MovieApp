import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"

export const useToken = () => {
    const [token, setToken] = useState<String | null>(null)
    useEffect(() => {
        const getToken = async () => {
            const token = await AsyncStorage.getItem('token')
            if (token) {
                setToken(token)
            }
        }
        getToken()
    }, [])
    return { token }
}