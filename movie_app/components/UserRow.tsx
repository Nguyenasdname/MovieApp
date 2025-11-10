import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import { User } from '@/interfaces/interfaces'
import { usePatch } from '@/hooks/usePatch'
import { useGet } from '@/hooks/useGet'

const UserRow = ({ user, refetchUser, setShowModal, setSelectedUser }: { user: User, refetchUser: () => void, setShowModal: (items: boolean) => void, setSelectedUser: (items: User) => void }) => {
    const { patchData } = usePatch()
    const {
        data: mainUser,
        loading: userLoading
    } = useGet<User>('/users/profile')

    const handleBan = async () => {
        try {
            const res = await patchData(`/users/${user._id}/ban`)
            if (res) {
                refetchUser()
            }
        } catch (err) {
            console.error(err)
        }
    }

    const handleUnban = async () => {
        try {
            const res = await patchData(`/users/${user._id}/unBan`)
            if (res) {
                refetchUser()
            }
        } catch (err) {
            console.error(err)
        }
    }

    const handleUpdateRole = (user: User) => {
        setShowModal(true)
        setSelectedUser(user)
    }

    if (userLoading) {
        return (
            <ActivityIndicator />
        )
    }

    return (
        <>
            {user._id !== mainUser?._id && (
                <View className="flex-row items-center py-2 border-b border-white">
                    <Text className="text-white w-32">{user._id}</Text>
                    <Text className="text-white w-32">{user.userName}</Text>
                    <Text className="text-white w-48">{user.userEmail}</Text>
                    <Text className="text-white w-32">{user.userStatus}</Text>
                    <Text className="text-white w-32">{user.userRole}</Text>
                    <View className="flex-row w-32">

                        {user.userStatus === 'Active' ? (
                            <TouchableOpacity onPress={handleBan} className="bg-red-500 px-2 py-1 rounded mr-2">
                                <Text className="text-white text-xs">Ban</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity onPress={handleUnban} className="bg-red-500 px-2 py-1 rounded mr-2">
                                <Text className="text-white text-xs">Unban</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity onPress={() => handleUpdateRole(user)} className="bg-blue-500 px-2 py-1 rounded">
                            <Text className="text-white text-xs">Update</Text>
                        </TouchableOpacity>
                    </View>
                </View >
            )}
        </>
    )
}

export default UserRow
