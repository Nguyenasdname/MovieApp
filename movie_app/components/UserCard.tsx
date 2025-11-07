import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { User } from '@/interfaces/interfaces'

const UserCard = ({ user }: { user: User }) => {
    return (
        <View className='flex flex-1 flex-row  border border-white text-white px-5 py-5 rounded-lg mb-5'>

            <View className="w-10 h-10 bg-white rounded-full mr-5 border border-white">
                <Image
                    source={{ uri: user.userImg }}
                    className="w-full h-full rounded-full" />
            </View>

            <View className='ml-5'>
                <Text className='text-white'>{user.userName}</Text>
            </View>

            <TouchableOpacity className='mx-5 bg-red-500 flex-row items-center justify-center'>
                <View className='bg-red-500 p-5'>
                    <Text className='text-white'>Ban</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default UserCard