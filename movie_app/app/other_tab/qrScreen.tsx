import { View, Text, TouchableOpacity, Image, ActivityIndicator, Alert } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useGet } from '@/hooks/useGet'
import { moviePackage, User } from '@/interfaces/interfaces'
import { usePost } from '@/hooks/usePost'

interface Transaction {
    'Mô tả': string
    'Giá trị': number
    [key: string]: any // nếu có thêm các trường khác
}

const QrScreen = () => {
    const { packageId } = useLocalSearchParams()
    const router = useRouter()
    const { postData } = usePost()
    const {
        data: movie_package,
        loading
    } = useGet<moviePackage>(`/movie_package/${packageId}`)

    const {
        data: user
    } = useGet<User>('/users/profile')



    const randomCode = Math.random().toString(36).substring(2, 8)

    const paymentInfor = `UserId${user?.userName}Code${randomCode}`
    const paymentAmount = movie_package?.price
    const QRImage = `https://img.vietqr.io/image/OCB-CASS0903210704-compact2.jpg?amount=${paymentAmount}&addInfo=${paymentInfor}&accountName=Nguyen Viet Nguyen`

    // const checkPayment = async () => {
    //     try {

    //         const res = await fetch(
    //             `https://script.google.com/macros/s/AKfycbxj-3eYlCmTW63LxUUPVi9QEUMA4kbb8tyWRoeVeslFY8Ymo0Yu6Sa_wmt3rQbfxrbP/exec`
    //         )
    //         const json = await res.json()
    //         const transacation = json.data[json.data.length - 1]
    //         const amount = transacation["Giá trị"]
    //         const infor = transacation["Mô tả"]
    //         if (res) {
    //             console.log(infor)
    //             console.log(amount)
    //         }

    //         if (paymentAmount === amount && paymentInfor.includes(infor)) {
    //             Alert.alert('Thanh Toán Thành Công')
    //             router.push('/(tabs)')
    //             return true
    //         }

    //     } catch (err) {
    //         console.log(err)
    //     }
    //     return false
    // }


    const checkPayment = async () => {
        try {
            const res = await fetch(
                `https://script.google.com/macros/s/AKfycbxj-3eYlCmTW63LxUUPVi9QEUMA4kbb8tyWRoeVeslFY8Ymo0Yu6Sa_wmt3rQbfxrbP/exec`
            )
            const json = await res.json()
            const transaction = json.data[json.data.length - 1]
            const amount = transaction["Giá trị"]
            const infor = transaction["Mô tả"]

            console.log("Thông tin giao dịch:", infor)
            console.log("Giá trị giao dịch:", amount)
            console.log("Noi dung chuyen khoan:", paymentInfor)
            console.log("Gia tri giao dich:", paymentAmount)

            if (paymentAmount === amount && infor.includes(paymentInfor)) {
                console.log('thanh toan thanh cong')
                if (intervalRef.current) {
                    clearInterval(intervalRef.current)
                    intervalRef.current = null
                }
                await postData('/subscription', {
                    movie_packageId: packageId
                })

                const res = await postData('/payment', {
                    amount: paymentAmount
                })
                if (res) {
                    Alert.alert('Thanh Toán Thành Công')
                    router.push('/(tabs)')
                    return true
                }


            }
        } catch (err) {
            console.log("Lỗi khi kiểm tra thanh toán:", err)
        }
        return false
    }

    const intervalRef = useRef<number | null>(null)

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            checkPayment()
        }, 5000)

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [movie_package])

    if (loading) {
        return (
            <ActivityIndicator />
        )
    }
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
                        uri: encodeURI(QRImage),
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