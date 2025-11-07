import { View, Text, Image, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { useGet } from '@/hooks/useGet'
import { User } from '@/interfaces/interfaces'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { images } from '@/constants/images'

const Profile = () => {
    const router = useRouter()
    const {
        data: user,
        loading: userLoading,
        error: userError,
    } = useGet<User>('/users/profile')

    useEffect(() => {
        const handle = async () => {
            const token = await AsyncStorage.getItem('token')
            if (!token) {
                router.push('/(auth)/login')
            }
        }
        handle()
    }, [])



    if (userLoading) {
        return (
            <ActivityIndicator />
        )
    }
    return (
        <>
            <View className="flex-1 bg-primary py-10 justify-center items-center relative">
                {/* Ảnh đại diện */}
                <Image source={images.bg} className="absolute w-full z-0 top-0" />
                <Image
                    source={{
                        uri: user?.userImg || 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
                    }}
                    className="w-40 h-40 rounded-full mb-6 border-4 border-white"
                    resizeMode="cover"
                />

                {/* Thông tin người dùng */}
                <Text className="text-2xl font-bold text-white">{user?.userName}</Text>
                <Text className="text-base text-gray-200 mt-1">{user?.userEmail}</Text>

                {/* Các nút chức năng */}
                <View className="mt-10 w-full">
                    <View className="flex-row justify-between mb-4">
                        <TouchableOpacity className="bg-white flex-1 mr-2 py-4 rounded-xl active:opacity-80"
                            onPress={() => router.push('/')}
                        >
                            <Text className="text-primary text-center font-semibold text-sm">Wishlist</Text>
                        </TouchableOpacity>

                        <TouchableOpacity className="bg-white flex-1 ml-2 py-4 rounded-xl active:opacity-80">
                            <Text className="text-primary text-center font-semibold text-sm">Your Package</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row justify-between">
                        {user?.userRole === 'admin' && (
                            <>
                                <TouchableOpacity className="bg-white flex-1 mr-2 py-4 rounded-xl active:opacity-80"
                                    onPress={() => router.push('/(auth)/userManager')}
                                >
                                    <Text className="text-indigo-700 text-center font-semibold text-sm">User Manager</Text>
                                </TouchableOpacity>
                                <TouchableOpacity className="bg-white flex-1 ml-2 py-4 rounded-xl active:opacity-80"
                                    onPress={() => router.push('/')}
                                >
                                    <Text className="text-yellow-500 text-center font-semibold text-sm">Revenue Dashboard</Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            </View>
        </>
    )
}

export default Profile
