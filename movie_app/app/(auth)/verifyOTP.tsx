import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { images } from '@/constants/images'
import { Link, useRouter } from 'expo-router'
import { icons } from '@/constants/icons'
import Field from '@/components/Field'
import { usePost } from '@/hooks/usePost'
import AsyncStorage from '@react-native-async-storage/async-storage'

const VerifyOTP = () => {
    const [otp, setOtp] = useState('')
    const [otpError, setOtpError] = useState('')
    const router = useRouter()
    const { postData, error: postError } = usePost()

    const handleVerifyOTP = async () => {
        try {
            const res = await postData(`/auth/verify-otp?action=register`, { otp: otp })
            if (!res) {
                setOtpError('Invalid OTP. Please enter a valid OTP.!')
                return
            }
            await AsyncStorage.clear()
            await AsyncStorage.setItem('token', res.token)
            router.push('/(tabs)')
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Invalid OTP. Please enter a valid OTP.!'
            setOtpError(message)
        }
    }

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" />

            <View className="flex justify-center items-center flex-1">
                <View className="mx-5">
                    <View className="items-center mb-10">
                        <Image source={icons.logo} className="w-12 h-10 mb-5" />
                        <Text className="text-white font-semibold text-4xl">Verify OTP</Text>
                    </View>
                    <View className="mb-5 w-[370px]">
                        <Field
                            label={`OTP`}
                            placeholder={`OTP...`}
                            value={otp}
                            onChangeText={(text: string) => setOtp(text)}
                            error={otpError}
                        />
                    </View>
                    <TouchableOpacity className="bg-accent rounded-full flex justify-center py-5 "
                        onPress={handleVerifyOTP}
                    >
                        <Text className="text-center">Verify</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default VerifyOTP