import AuthForm from "@/components/AuthForm"
import { icons } from "@/constants/icons"
import { images } from "@/constants/images"
import { useEffect } from "react"
import { Image, Text, View } from "react-native"

const Login = () => {
    useEffect(() => {
        console.log('LOGINNNN')
    }, [])

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0" />

            <View className="flex justify-center items-center flex-1">
                <AuthForm type={'login'} />
            </View>
        </View>
    )
}
export default Login