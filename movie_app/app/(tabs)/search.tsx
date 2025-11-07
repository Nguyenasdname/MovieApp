import MovieCard from '@/components/MovieCard'
import SearchBar from "@/components/SearchBar"
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import useFetch from '@/hooks/useFetch'
import { usePost } from '@/hooks/usePost'
import { fetchMovies } from '@/services/api'
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'


const Search = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const { postData } = usePost()
    const {
        data: movies,
        loading,
        error,
        refetch: loadMovies,
        reset,
    } = useFetch(() => fetchMovies({
        query: searchQuery
    }), false)

    useEffect(() => {
        const timeoutId = setTimeout(
            async () => {
                if (searchQuery.trim()) {
                    await loadMovies()
                } else {
                    reset()
                }
            }, 500)
        return () => clearTimeout(timeoutId)
    }, [searchQuery])

    useEffect(() => {
        const sendMetrics = async () => {
            if (searchQuery.trim()) {
                if (movies?.length > 0 && movies[0]) {
                    try {
                        console.log(movies[0])
                        const res = await postData('/metrics/updateSearchCount', {
                            query: searchQuery,
                            movie: movies[0]
                        })
                        if(!res) console.log('hell nah')
                    } catch (err) {
                        console.log(err)
                    }
                }
            }
        }
        sendMetrics()
    }, [movies])
    return (
        <View className='flex-1 bg-primary'>
            <Image source={images.bg} className="flex-1 absolute w-full z-0"
                resizeMode='cover' />

            <FlatList
                data={movies}
                renderItem={({ item }) =>
                    <MovieCard {...item} />}
                keyExtractor={(item) => item.id.toString()}
                className='px-5'
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListHeaderComponent={
                    <>
                        <View className='w-full flex-row justify-center mt-20 items-center'>
                            <Image source={icons.logo} className='w-12 h-10' />
                        </View>

                        <View className='my-5'>
                            <SearchBar
                                placeholder='Search Movie...'
                                value={searchQuery}
                                onChangeText={(text: string) => setSearchQuery(text)}
                            />
                        </View>
                        {loading && (
                            <ActivityIndicator size='large' color='#0000ff' className='my-5' />
                        )}
                        {error && (
                            <View className='text-red-500 px-5 my-3'>
                                Error: {error?.message}
                            </View>
                        )}
                        {!loading && !error && searchQuery.trim() && movies?.length > 0 && (
                            <Text className='text-xl text-white font-bold'>
                                Search Result For{' '}
                                <Text className='text-accent '>{searchQuery}</Text>
                            </Text>
                        )}
                    </>
                }
                ListEmptyComponent={
                    !loading && !error ? (
                        <View className='mt-10 px-5'>
                            <Text className='text-center text-gray-500'>
                                {searchQuery.trim() ? 'No movies found' : 'Search for a movies'}
                            </Text>
                        </View>
                    ) : null
                }
            />
        </View>
    )
}

export default Search