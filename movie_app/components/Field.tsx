import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { icons } from '@/constants/icons'

interface Props {
    label: string,
    placeholder: string,
    value?: string,
    onPress?: () => void,
    onChangeText?: (text: string) => void
    secureTextEntry?: boolean,
    icon?: boolean
    error?: string
}

const Field = ({ label, placeholder, value, onPress, onChangeText, secureTextEntry, icon, error }: Props) => {
    const [isSecure, setIsSecure] = useState(secureTextEntry)
    return (
        <View className=''>
            <Text className='text-white text-lg mb-3 ml-3'>{label}</Text>
            <View className='flex-row items-center bg-white/10 rounded-full px-5 py-2'>
                <TextInput
                    onPress={onPress}
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    placeholderTextColor="#a8b5db"
                    className='flex-1 ml-2 text-white'
                    secureTextEntry={isSecure}
                />
                {icon && (
                    <TouchableOpacity
                        onPress={() => setIsSecure(!isSecure)}
                    >
                        <Image source={icons.eyeOff} className='size-5' resizeMode='contain' tintColor='#ab8bff' />
                    </TouchableOpacity>
                )}
            </View>
            <View className='ml-3 h-5'>
                {error && (

                    <Text className='text-red-500 text-sm font-semibold'>{error}</Text>

                )}
            </View>
        </View>
    )
}

export default Field