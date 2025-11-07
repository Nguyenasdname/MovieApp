
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { Button, View } from 'react-native';
import { useEffect } from 'react';
import { usePost } from '@/hooks/usePost';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

// WebBrowser.maybeCompleteAuthSession()

const GoogleLoginButton = () => {
    // const [request, response, promptAsync] = Google.useAuthRequest({
    //     iosClientId: '261666969668-7o2k9huqtuo35knerfejs4gspbmamnhk.apps.googleusercontent.com',
    //     androidClientId: '261666969668-8qbkvpb0fhkin77gffje31iljbt6prq9.apps.googleusercontent.com',
    //     webClientId: '261666969668-lu8ulh1j7922mh014048oqb5h2avufqi.apps.googleusercontent.com',
    // })
    const { postData } = usePost()
    const router = useRouter()

    // useEffect(() => {
    //     const handleGoogleLogin = async () => {
    //         if (response?.type === 'success') {
    //             try {
    //                 const idToken = response.authentication?.idToken
    //                 const res = await postData('/auth/google-login', {
    //                     googleToken: idToken
    //                 })
    //                 console.log(res)
    //                 if (res.token) {
    //                     await AsyncStorage.setItem('token', res.token)
    //                     router.push('/(tabs)')
    //                 } else {
    //                     alert('No Token')
    //                 }
    //             } catch (err: any) {
    //                 console.log(err)
    //             }
    //         }
    //     }
    //     handleGoogleLogin()
    // }, [response])

    // return (
    //     <Button title='Login With Google' onPress={() => promptAsync()} />
    // )

}

export default GoogleLoginButton