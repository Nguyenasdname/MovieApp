import { icons } from "@/constants/icons"
import useFetch from "@/hooks/useFetch"
import { fetchApiKkPhim, fetchMoviesDetails, fetchMovieVideos } from "@/services/api"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native"
import { useVideoPlayer, VideoView } from 'expo-video'
import VideoPlay from "@/components/VideoPlay"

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


const WatchMovie = () => {
    const { uri, id } = useLocalSearchParams()
    const {
        data: movie,
        loading
    } = useFetch(() => fetchMoviesDetails(id as string))



    return (
        <View className='bg-primary flex-1'>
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
                </View>
                <View className='flex-col items-start justify-center mt-5 px-5'>
                    <Text className='text-white font-bold text-xl'>
                        {movie?.title}
                    </Text>
                </View>
                {loading ? (
                    <View className='flex-1 justify-center items-center'>
                        <ActivityIndicator size='large' color='#fff' />
                    </View>
                ) : (
                    <View>
                        {uri && (
                            <VideoPlay uri={uri as string} />
                        )}
                    </View>
                )}

                <View className="mt-5 flex-1 justify-center items-center">

                    <Image
                        source={{ uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}` }}
                        className='w-[250px] h-[500px]'
                        resizeMode='stretch'
                    />
                    <Text className='text-white font-bold text-xl'>
                        {movie?.title}
                    </Text>
                    <View className='flex-col items-start justify-center mt-5 px-5'>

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
                </View>

                <View className='px-5 mt-8'>
                    <Text className='text-white text-lg font-semibold mb-4'>Bình luận</Text>

                    {/* Ô nhập bình luận */}
                    <View className='flex-row items-center mb-6'>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/150?img=3' }} // Avatar mẫu
                            className='w-10 h-10 rounded-full mr-3'
                        />
                        <View className='flex-1 bg-white/10 rounded-full px-4 py-2'>
                            <TextInput
                                className='text-white/70'
                                placeholder="Viết bình luận..."
                            />
                        </View>
                    </View>

                    {/* Danh sách bình luận */}
                    <View className='space-y-5'>
                        {/* Bình luận mẫu */}
                        <View className='flex-row'>
                            <Image
                                source={{ uri: 'https://i.pravatar.cc/150?img=5' }}
                                className='w-10 h-10 rounded-full mr-3'
                            />
                            <View className='flex-1'>
                                <View className='bg-white/10 rounded-xl px-4 py-3'>
                                    <Text className='text-white font-medium'>Nguyễn Văn A</Text>
                                    <Text className='text-white/80 mt-1'>Phim hay quá! Nội dung cuốn và hình ảnh đẹp.</Text>
                                </View>
                                <Text className='text-white/40 text-xs mt-1'>2 giờ trước</Text>
                            </View>
                        </View>

                        {/* Bình luận mẫu khác */}
                        <View className='flex-row'>
                            <Image
                                source={{ uri: 'https://i.pravatar.cc/150?img=8' }}
                                className='w-10 h-10 rounded-full mr-3'
                            />
                            <View className='flex-1'>
                                <View className='bg-white/10 rounded-xl px-4 py-3'>
                                    <Text className='text-white font-medium'>Trần Thị B</Text>
                                    <Text className='text-white/80 mt-1'>Ai biết phim tương tự không, mình mê thể loại này lắm!</Text>
                                </View>
                                <Text className='text-white/40 text-xs mt-1'>1 ngày trước</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

        </View>
    )
}

export default WatchMovie