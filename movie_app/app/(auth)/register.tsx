import { View, Text, Image } from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import AuthForm from '@/components/AuthForm'

const Register = () => {
    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" />

            <View className="flex justify-center items-center flex-1">
                <AuthForm type={'register'} />
            </View>
        </View>
    )
}

export default Register