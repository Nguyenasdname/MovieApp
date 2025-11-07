import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Link, useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useGet } from '@/hooks/useGet'
import { User } from '@/interfaces/interfaces'

const LoginDisplay = () => {
    const [showMenu, setShowMenu] = useState(false)
    const [isLogin, setIsLogin] = useState(false)
    const router = useRouter()


    const {
        data: user,
        loading: userLoading,
    } = useGet<User>('/users/profile')

    useEffect(() => {
        const checkLogin = async () => {
            const token = await AsyncStorage.getItem('token')
            if (token) {
                setIsLogin(true)
            } else {
                setIsLogin(false)
            }
        }
        checkLogin()
    }, [])



    const handleLogout = async () => {
        console.log('Logging out...')
        await AsyncStorage.clear()
        setIsLogin(false)
        router.replace('/(tabs)')
    }

    if (userLoading) {
        return (
            <ActivityIndicator
                size='large'
                color='#0000ff'
                className="mt-10 self-center"
            />
        )
    }
    return (
        <>
            {isLogin && user ? (
                <>
                    <TouchableOpacity className="w-10 h-10 bg-white rounded-full z-50"
                        onPress={() => setShowMenu(!showMenu)}
                    >
                        <Image
                            source={{ uri: user.userImg }}
                            className="w-10 h-10 rounded-full" />
                    </TouchableOpacity>
                    {showMenu && (
                        <View className="absolute top-12 right-0 bg-accent rounded-lg shadow-lg z-50 p-3 w-40">
                            <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                                <Text className="text-dark py-2">Profile</Text>
                                <View className="bg-black h-[1px] w-full"></View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => router.push('/package_movie/packageMovie')}>
                                <Text className="text-dark py-2">Package</Text>
                                <View className="bg-black h-[1px] w-full"></View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => router.push('/')}>
                                <Text className="text-dark py-2">Wishlist</Text>
                                <View className="bg-black h-[1px] w-full"></View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleLogout()}>
                                <Text className="text-dark py-2">Logout</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </>
            ) : (
                <TouchableOpacity className="bg-accent rounded-full px-6 py-2"
                    onPress={() => router.push('/(auth)/login')}
                >
                    <Link href={`/(auth)/login`} asChild>
                        <Text className="text-dark font-semibold text-base tracking-wide">Login</Text>
                    </Link>
                </TouchableOpacity>
            )}
        </>
    )
}

export default LoginDisplay