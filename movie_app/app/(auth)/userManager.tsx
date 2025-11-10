import { View, Text, TextInput, ScrollView, TouchableOpacity, ActivityIndicator, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useGet } from '@/hooks/useGet'
import { User } from '@/interfaces/interfaces'
import { useRouter } from 'expo-router'
import { icons } from '@/constants/icons'
import UserRow from '@/components/UserRow'
import { images } from '@/constants/images'
import PopupNotice from '@/components/PopupNotice'
import { Picker } from '@react-native-picker/picker'
import { usePatch } from '@/hooks/usePatch'

const UserManager = () => {
    const router = useRouter()
    const [search, setSearch] = useState('')
    const [filteredUsers, setFilteredUsers] = useState<User[]>([])
    const [showModal, setShowModal] = useState(false)
    const [role, setRole] = useState('')
    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const { patchData } = usePatch()

    const {
        data: users,
        loading,
        error,
        refetch: refetchUser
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

    const handleUpdateRole = async () => {
        try {
            const res = await patchData(`/users/${selectedUser?._id}/update-role`, {
                role: role
            })
            if (res) {
                refetchUser()
            }
        } catch (err) {
            console.error(err)
        }
    }

    if (loading) {
        return <ActivityIndicator />
    }

    return (
        <View className="flex-1 bg-primary px-6 py-8 relative">
            <Image source={images.bg} className="flex-1 absolute w-[500px] z-0"
                resizeMode='cover' />
            <TouchableOpacity
                className='absolute top-10 left-0 right-0 mx-5 bg-black/40 py-3.5 flex-row items-center justify-center z-50 w-[50px] rounded-full'
                onPress={router.back}
            >
                <Text className='text-white'>←</Text>
            </TouchableOpacity>

            <Text className="text-2xl font-bold text-white mb-4 mt-20">User Management</Text>

            <TextInput
                placeholder="Search by name or email..."
                placeholderTextColor="#ccc"
                value={search}
                onChangeText={setSearch}
                className="bg-white rounded-xl px-4 py-3 mb-6 text-gray-800 shadow-md"
            />

            <ScrollView horizontal>
                <View className="min-w-full">
                    <View className="flex-row border-b border-white pb-2 mb-2">
                        <Text className="text-white font-bold w-32">ID</Text>
                        <Text className="text-white font-bold w-32">Name</Text>
                        <Text className="text-white font-bold w-48">Email</Text>
                        <Text className="text-white font-bold w-32">Status</Text>
                        <Text className="text-white font-bold w-32">Role</Text>
                        <Text className="text-white font-bold w-32">Actions</Text>
                    </View>

                    {filteredUsers.map(user => (
                        <UserRow
                            key={user._id}
                            user={user}
                            refetchUser={refetchUser}
                            setShowModal={setShowModal}
                            setSelectedUser={setSelectedUser}
                        />
                    ))}
                </View>
            </ScrollView>

            <PopupNotice visible={showModal}>
                <View className="bg-primary p-6 rounded-xl">
                    <Text className="text-lg font-semibold mb-4 text-center text-light-200">Choose Role</Text>

                    <View className="border border-gray-300 rounded-lg mb-6 text-white">
                        <Picker
                            selectedValue={role}
                            onValueChange={(itemValue) => setRole(itemValue)}
                            style={{ height: 50, color: 'white' }}
                            className='text-white'
                        >
                            <Picker.Item label="User" value="user" />
                            <Picker.Item label="Admin" value="admin" />
                        </Picker>
                    </View>

                    <View className="flex-row justify-between">
                        <TouchableOpacity
                            className="bg-gray-400 py-3 px-6 rounded-xl"
                            onPress={() => setShowModal(false)}
                        >
                            <Text className="text-white font-semibold">Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className="bg-green-600 py-3 px-6 rounded-xl"
                            onPress={() => {
                                handleUpdateRole()
                                setShowModal(false)
                            }}
                        >
                            <Text className="text-white font-semibold">Update</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </PopupNotice>
        </View>
    )
}

export default UserManager
