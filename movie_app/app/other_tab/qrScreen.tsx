import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import React from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useGet } from '@/hooks/useGet'
import { moviePackage, User } from '@/interfaces/interfaces'

const QrScreen = () => {
    const { packageId } = useLocalSearchParams()
    const router = useRouter()
    const {
        data: movie_package,
        loading
    } = useGet<moviePackage>(`/movie_package/${packageId}`)

    const {
        data: user
    } = useGet<User>('/users/profile')

    if (loading) {
        return (
            <ActivityIndicator />
        )
    }

    const paymentInfor = `UserId${user?.userName}PackageName${movie_package?.packageName}`
    const paymentAmount = `${movie_package?.price}`
    return (
        <View className='bg-primary flex-1'>
            <View className='w-full flex-row justify-center mt-20 items-center'>
                <Image source={icons.logo} className='w-12 h-10' />
            </View>
            <Image source={images.bg} className="flex-1 absolute w-full z-0"
                resizeMode='cover' />
            <View className=''>
                <TouchableOpacity
                    className='absolute top-[-50px] left-0 right-0 mx-5 bg-black/40  py-3.5 flex-row items-center justify-center z-50 
                w-[50px] rounded-full'
                    onPress={router.back}
                >
                    <Image
                        source={icons.arrow}
                        className='size-6 mr-1 mt-0.5 rotate-180'
                        tintColor='#fff'
                    />
                </TouchableOpacity>
            </View>
            <Text className="text-white text-xl font-semibold mb-4 text-center mt-10">
                Scan QR To Make Payment
            </Text>
            <View className='mb-5 mt-10'>
                <Image
                    source={{
                        uri: encodeURI(`https://img.vietqr.io/image/OCB-CASS0903210704-compact2.jpg?amount=${paymentAmount}&addInfo=${paymentInfor}&accountName=Nguyen Viet Nguyen`),
                    }}
                    style={{ width: '100%', height: 400 }}
                    resizeMode='contain'
                />

            </View>
            <Text className='text-white'>{packageId}</Text>
            <View className='flex justify-center items-center'>

            </View>
        </View>
    )
}

export default QrScreen