import { icons } from '@/constants/icons'
import useFetch from '@/hooks/useFetch'
import { fetchApiKkPhim, fetchMoviesDetails, fetchMovieVideos } from '@/services/api'
import { router, useLocalSearchParams } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, Image, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { FontAwesome5 } from '@expo/vector-icons'
import YoutubePlayer from 'react-native-youtube-iframe'
import { useGet } from '@/hooks/useGet'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useToken } from '@/hooks/useToken'
import PopupNotice from '@/components/PopupNotice'

interface MovieInforProps {
    label: string,
    value?: string | number | null
}

const MovieInfor = ({ label, value }: MovieInforProps) => {
    return (
        <View className='flex-col items-start justify-center mt-5'>
            <Text className='text-light-200 font-normal text-sm'>
                {label}
            </Text>
            <Text className='text-light-100 font-bold text-sm mt-2'>
                {value || 'N/A'}
            </Text>
        </View>
    )
}

const MovieDetails = () => {
    const [uri, setUri] = useState('')
    const { id } = useLocalSearchParams()
    const [showTrailer, setShowTrailer] = useState(false)
    const [isLogin, setIsLogin] = useState(true)
    const [isPackage, setIsPackage] = useState(true)
    const [isExpires, setIseExpires] = useState(false)
    const [expiresContent, setExpiresContent] = useState('')

    const formatDate = (iso: string) => {
        const date = new Date(iso);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };



    const {
        data: movie,
        loading
    } = useFetch(() => fetchMoviesDetails(id as string))

    const {
        data: movieVideo,
        loading: movieVideoLoading
    } = useFetch(() => fetchMovieVideos(id as string))

    const {
        data: movieApiKkPhim,
        loading: movieApiKkPhimLoading
    } = useFetch(() => fetchApiKkPhim(id as string))

    const { token } = useToken()


    const embed_link = movieApiKkPhim?.episodes
        ? movieApiKkPhim?.episodes.flatMap(ep => ep.server_data.map(sd => sd.link_embed))[0]
        : ''

    useEffect(() => {
        if (embed_link) {
            setUri(embed_link)
        }
    }, [embed_link])
    console.log(uri)

    const trailerKey = movieVideo?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube')?.key

    const { data: sub, error: subError } = useGet(`/subscription`)

    const handleOnClose = () => {
        setIsLogin(true)
        setIsPackage(true)
        setIseExpires(false)
    }

    const handleOncloseLogin = () => {
        setIsLogin(true)
        router.push('/(auth)/login')
    }

    const handleWatchMovie = () => {
        if (!token || token === '') {
            console.log('noTOken')
            setIsLogin(false)
            return
        }
        if (subError) {
            setIsPackage(false)
            return
        }
        if (sub.package && sub.isActive === false) {
            setIseExpires(true)
            console.log(sub)
            setExpiresContent(`Your package now expires at: ${formatDate(sub.expiresAt)}`)
            return
        }

        if (uri === '') {
            Alert.alert(`This movie is not available in our system.`)
            return
        }

        router.push(`/movies/watch?id=${id}&uri=${uri}`)
    }

    return (
        <View className='bg-primary flex-1'>
            {loading ? (
                <>
                    <View className='flex-1 justify-center items-center'>
                        <ActivityIndicator size='large' color='#fff' />
                    </View>
                </>
            ) : (
                <View>
                    <TouchableOpacity
                        className='absolute top-10 left-0 right-0 mx-5 bg-black/40  py-3.5 flex-row items-center justify-center z-50 
                w-[50px] rounded-full'
                        onPress={router.back}
                    >
                        <Image
                            source={icons.arrow}
                            className='size-6 mr-1 mt-0.5 rotate-180'
                            tintColor='#fff'
                        />
                    </TouchableOpacity>
                    <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
                        <View>
                            <Image
                                source={{ uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}` }}
                                className='w-full h-[530px]'
                                resizeMode='stretch'
                            />
                            <View className='flex-col items-start justify-center mt-5 px-5'>
                                <Text className='text-white font-bold text-xl'>
                                    {movie?.title}
                                </Text>
                                <View className='flex-row items-center gap-x-1 mt-2 '>
                                    <Text className='text-light-200 text-sm'>
                                        {movie?.release_date?.split('-'[0])}
                                    </Text>
                                    <Text className='text-light-200 text-sm'>
                                        {movie?.runtime}m
                                    </Text>
                                </View>
                                <View className='flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2'>
                                    <Image
                                        source={icons.star}
                                        className='size-4'
                                    />
                                    <Text className='text-white font-bold text-sm'>
                                        {Math.round(movie?.vote_average ?? 0)}/10
                                    </Text>
                                    <Text className='text-light-200 text-sm'>
                                        (${movie?.vote_count} votes)
                                    </Text>
                                </View>
                            </View>
                            <MovieInfor label='Overview' value={movie?.overview} />

                            <MovieInfor label='Genres' value={movie?.genres?.map((g) => g.name).join(' - ') || 'N/A'} />

                            <View className='flex flex-row justify-between w-1/2'>
                                <MovieInfor label='Budget' value={`$${movie?.budget / 1_000_000} milion`} />
                                <MovieInfor label='Revenue' value={`${Math.round(movie?.revenue) / 1_000_000}`} />
                            </View>
                            <MovieInfor label='Production Companies' value={movie?.production_companies.map((c) => c.name).join(' - ') || 'N/A'} />

                            <View className='flex-row justify-center mx-10 mt-20 items-center'>
                                <TouchableOpacity className='flex-row bg-white px-10 py-5 rounded-lg border border-white'
                                    onPress={() => setShowTrailer(!showTrailer)}
                                >
                                    <FontAwesome5 name='film' size={18} color='#333' />
                                    <Text className='text-dark-200 font-semibold ml-3'>Watch Trailer</Text>
                                </TouchableOpacity>
                                <TouchableOpacity className='flex-row ml-10 bg-dark px-10 py-5 rounded-lg border border-white'
                                    onPress={() => handleWatchMovie()}
                                >
                                    <FontAwesome5 name='play-circle' size={18} color='#fff' />
                                    <Text className='text-light-200 font-semibold ml-3'>Watch Movies</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <Modal visible={showTrailer} animationType='fade' transparent>
                            <View className='absolute top-0 bottom-0 left-0 right-0 bg-black/80 justify-center items-center'>
                                <TouchableOpacity
                                    className='absolute top-10 left-5 z-50 bg-white px-4 py-2 rounded-full'
                                    onPress={() => setShowTrailer(false)}
                                >
                                    <Text className='text-black font-bold'>Close</Text>
                                </TouchableOpacity>

                                {trailerKey ? (
                                    <View className='w-[90%] h-[250px] rounded-lg overflow-hidden'>
                                        <YoutubePlayer height={250} videoId={trailerKey} play={false} />
                                    </View>
                                ) : (
                                    <Text className='text-white text-lg'>Trailer not available</Text>
                                )}
                            </View>
                        </Modal>

                    </ScrollView>
                    {/* Login */}
                    <PopupNotice visible={!isLogin}>
                        <View className="items-center">
                            <Text className="text-xl font-bold text-white mb-2">Login Required</Text>
                            <Text className="text-sm text-gray-200 mb-4 text-center">
                                Please log in to continue watching movies and access premium features.
                            </Text>
                            <View className="flex-row space-x-4">
                                <TouchableOpacity
                                    className="bg-white px-4 py-2 rounded-md"
                                    onPress={() => {
                                        handleOncloseLogin();
                                        router.push("/(auth)/login");
                                    }}
                                >
                                    <Text className="text-black font-semibold">Log In</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    className="border border-white px-4 py-2 rounded-md ml-5"
                                    onPress={handleOnClose}
                                >
                                    <Text className="text-white font-semibold">Maybe Later</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </PopupNotice>
                    {/* Expires */}
                    <PopupNotice visible={isExpires}>
                        <View className="items-center">
                            <Text className="text-xl font-bold text-white mb-2">
                                ⏳ Your subscription has expired
                            </Text>
                            <Text className="text-sm text-gray-200 mb-1 text-center">
                                {expiresContent}
                            </Text>
                            <Text className="text-sm text-gray-200 mb-4 text-center">
                                To continue watching movies, please renew or upgrade your package.
                            </Text>

                            <View className="flex-row space-x-4">
                                <TouchableOpacity
                                    className="bg-white px-4 py-2 rounded-md"
                                    onPress={() => {
                                        handleOnClose();
                                        router.push('/other_tab/packageMovie');
                                    }}
                                >
                                    <Text className="text-black font-semibold">View Packages</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    className="border border-white px-4 py-2 rounded-md ml-5"
                                    onPress={handleOnClose}
                                >
                                    <Text className="text-white font-semibold">Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </PopupNotice>
                    {/* Package */}
                    <PopupNotice visible={!isPackage}>
                        <View className="items-center">
                            <Text className="text-xl font-bold text-white mb-2">🔓 Unlock unlimited movies</Text>
                            <Text className="text-sm text-gray-200 mb-4 text-center">
                                You&apos;re missing out! Subscribe now to enjoy full access to our movie library, ad-free viewing, and HD quality.
                            </Text>
                            <View className="flex-row space-x-4">
                                <TouchableOpacity
                                    className="bg-yellow-400 px-4 py-2 rounded-md"
                                    onPress={() => {
                                        handleOnClose();
                                        router.push(`/other_tab/packageMovie`);
                                    }}
                                >
                                    <Text className="text-black font-semibold">Explore Packages</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    className="border border-white px-4 py-2 rounded-md ml-5"
                                    onPress={handleOnClose}
                                >
                                    <Text className="text-white font-semibold">Maybe Later</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </PopupNotice>

                </View>
            )}

        </View>
    )
}

export default MovieDetails