import { View, Text, TextInput, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useGet } from '@/hooks/useGet'
import { User } from '@/interfaces/interfaces'
import { useRouter } from 'expo-router'
import { icons } from '@/constants/icons'
import UserCard from '@/components/UserCard'

const UserManager = () => {
    const router = useRouter()
    const [search, setSearch] = useState('')
    const [filteredUsers, setFilteredUsers] = useState<User[]>([])

    const {
        data: users,
        loading,
        error,
    } = useGet<User[]>('/users/allUser')

    useEffect(() => {
        if (users) {
            const filtered = users.filter(user =>
                user.userName.toLowerCase().includes(search.toLowerCase()) ||
                user.userEmail.toLowerCase().includes(search.toLowerCase())
            )
            setFilteredUsers(filtered)
        }
    }, [search, users])




    if (loading) {
        return (
            <ActivityIndicator />
        )
    }

    return (
        <View className="flex-1 bg-primary px-6 py-8 relative">
            <TouchableOpacity
                className='absolute top-10 left-0 right-0 mx-5 bg-black/40  py-3.5 flex-row items-center justify-center z-50 
                            w-[50px] rounded-full'
                onPress={router.back}
            >
                <Image
                    source={icons.arrow}
                    className='size-6 mr-1 mt-0.5 rotate-180'
                    tintColor='#fff'
                />
            </TouchableOpacity>
            <View className='mt-10'></View>
            <View className='mt-10'></View>
            <View className='mt-10'></View>
            <Text className="text-2xl font-bold text-white mb-4">User Management</Text>

            <TextInput
                placeholder="Search by name or email..."
                placeholderTextColor="#ccc"
                value={search}
                onChangeText={setSearch}
                className="bg-white rounded-xl px-4 py-3 mb-6 text-gray-800 shadow-md"
            />

            {loading ? (
                <ActivityIndicator size="large" color="#fff" />
            ) : (
                <FlatList
                    data={filteredUsers}
                    keyExtractor={(item) => item._id}
                    renderItem={({ item }) => <UserCard user={item} />}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    )
}

export default UserManager
