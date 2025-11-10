import { usePost } from "@/hooks/usePost"
import { Link, useRouter } from "expo-router"
import { useState } from "react"
import { ActivityIndicator, Alert, Image, ScrollView, Text, TouchableOpacity, View } from "react-native"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { icons } from "@/constants/icons";
import Field from "./Field";
import GoogleLoginButton from "./GoogleLoginButton";

const AuthForm = ({ type }: { type: 'login' | 'register' }) => {
    const [loginId, setLoginId] = useState('')
    const [password, setPasswrod] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [usernameError, setUsernameError] = useState('')
    const [emailError, setEmailError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [loginIdError, setLoginIdError] = useState('')
    const [error, setError] = useState('')

    const router = useRouter()

    const { postData, loading } = usePost()

    const handleLogin = async () => {
        try {
            let hasError = false
            if (loginId.trim() === '') {
                setLoginIdError('Missing Login Field!')
                hasError = true
            }
            if (password.trim() === '') {
                setError('Missing Password Field!')
                hasError = true
            }

            if (hasError) {
                return
            }

            const res = await postData('/auth/login', {
                loginId: loginId.toLowerCase(),
                userPass: password
            })

            if (res.token) {
                await AsyncStorage.setItem('token', res.token)
                router.push('/(tabs)')
            } else {
                setError('Login Failed!')
                return
            }

        } catch (err: any) {
            setError(err.response?.data.message)
            setLoginIdError('')
        }
    }

    const handleRegister = async () => {
        let hasError = false

        if (username.trim() === '') {
            setUsernameError('Missing username field!')
            hasError = true
        }

        if (email.trim() === '') {
            setEmailError('Missing email field!')
            hasError = true
        }

        if (password.trim() === '' || confirmPassword.trim() === '') {
            setPasswordError('Missing password field!')
            hasError = true
        }

        if (hasError) {
            return
        }

        if (password !== confirmPassword) {
            setPasswordError('Incorrect Confirm Password!')
            return
        }

        try {
            const res = await postData('/auth/register', {
                userName: username,
                userEmail: email,
                userPass: password
            })

            if (res.token) {
                await AsyncStorage.setItem('token', res.token)
                await AsyncStorage.setItem('email', res.email)
                router.push('/(auth)/verifyOTP')
            }
        } catch (err: any) {
            console.log(err.response?.data)
            if (err.response?.status === 400) {
                const errors = err.response.data.errors
                if (errors.userName) setUsernameError(errors.userName)
                if (errors.userEmail) setEmailError(errors.userEmail)
            }
            setPasswrod('')
            setConfirmPassword('')
        }


    }

    return (
        <View className="flex-1 flex justify-center w-full">
            {type === 'login' && (
                <View className="mx-5">
                    <View className="items-center mb-10">
                        <Image source={icons.logo} className="w-12 h-10 mb-5" />
                        <Text className="text-white font-semibold text-4xl">Welcome Back</Text>
                    </View>
                    <View className="mb-5">
                        <Field
                            label={`Username`}
                            placeholder={`Username or Email...`}
                            value={loginId}
                            onChangeText={(text: string) => setLoginId(text)}
                            error={loginIdError}
                        />
                    </View>
                    <View className="mb-5">
                        <Field
                            label={`Password`}
                            placeholder={`Password...`}
                            value={password}
                            onChangeText={(text: string) => setPasswrod(text)}
                            secureTextEntry={true}
                            icon={true}
                            error={error}
                        />
                    </View>
                    <TouchableOpacity className="bg-accent rounded-full flex justify-center py-5 "
                        onPress={() => handleLogin()}
                    >
                        <Text className="text-center">Login</Text>
                    </TouchableOpacity>
                    <View className="mt-8 flex-row justify-between items-center mx-2">
                        <View className="h-[1px] w-40 bg-accent"></View>
                        <Text className="text-white font-semibold text-sm">or</Text>
                        <View className="h-[1px] w-40 bg-accent"></View>
                    </View>
                    {/* 
                    <View className="mt-5">
                        <GoogleLoginButton />
                    </View> */}

                    <View className="mt-5 flex-row justify-center">
                        <Text className="text-white font-semibold text-sm mr-1">
                            Don&apos;t Have An Account ?
                        </Text>
                        <Link href={`/(auth)/register`}>
                            <Text className="text-white font-semibold text-sm underline">
                                Register
                            </Text>
                        </Link>
                    </View>
                    <View className="mt-5 flex-row justify-center">
                        <Link href={`/(tabs)`}>
                            <Text className="text-white font-semibold text-sm underline">
                                Continue as guest
                            </Text>
                        </Link>
                    </View>
                </View>
            )}

            {type === 'register' && (
                <ScrollView className="flex-1 mb-20">
                    <View className="mx-5 mt-[100px]">
                        <View className="items-center mb-10">
                            <Image source={icons.logo} className="w-12 h-10 mb-5" />
                            <Text className="text-white font-semibold text-4xl">Create An Acoout</Text>
                        </View>

                        <View className="mb-5">
                            <Field
                                label="Username"
                                placeholder="Enter your username..."
                                value={username}
                                onChangeText={(text: string) => setUsername(text)}
                                error={usernameError}
                            />
                        </View>

                        <View className="mb-5">
                            <Field
                                label="Email"
                                placeholder="Enter your email..."
                                value={email}
                                onChangeText={(text: string) => setEmail(text)}
                                error={emailError}
                            />
                        </View>

                        <View className="mb-5">
                            <Field
                                label="Password"
                                placeholder="Enter your password..."
                                value={password}
                                onChangeText={(text: string) => setPasswrod(text)}
                                secureTextEntry={true}
                                icon={true}
                                error={passwordError}
                            />
                        </View>

                        <View className="mb-5">
                            <Field
                                label="Confirm Password"
                                placeholder="Re-enter your password..."
                                value={confirmPassword}
                                onChangeText={(text: string) => setConfirmPassword(text)}
                                secureTextEntry={true}
                                icon={true}
                                error={passwordError}
                            />
                        </View>

                        <TouchableOpacity
                            className="bg-yellow-400 border border-black rounded-full flex justify-center py-5"
                            onPress={() => handleRegister()}
                        >
                            {loading ? (
                                <ActivityIndicator />
                            ) : (
                                <Text className="text-center">Register</Text>
                            )}
                        </TouchableOpacity>

                        <View className="mt-5 flex-row justify-center">
                            <Text className="text-white font-semibold text-sm mr-1">
                                Already Have An Account?
                            </Text>
                            <Link href={`/(auth)/login`}>
                                <Text className="text-white font-semibold text-sm underline">
                                    Login
                                </Text>
                            </Link>
                        </View>
                    </View>
                </ScrollView>
            )}
        </View>
    )
}

export default AuthForm