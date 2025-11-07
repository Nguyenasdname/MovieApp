import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingMovieCard from "@/components/TrendingMovieCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import useFetch from "@/hooks/useFetch";
import { useGet } from "@/hooks/useGet";
import { User } from "@/interfaces/interfaces";
import { fetchMovies } from "@/services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false)
  const [isLogin, setIsLogin] = useState(false)

  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem('token')
      if (token) {
        setIsLogin(true)
      } else {
        setIsLogin(false)
      }
    }
    checkLogin()
  }, [])

  const {
    data: user,
    loading: userLoading,
    error: userError
  } = useGet<User>('/users/profile')

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError
  } = useGet('/metrics/trendingMovies')

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError
  } = useFetch(() => fetchMovies({
    query: ''
  }))

  const handleLogout = async () => {
    console.log('Logging out...')
    await AsyncStorage.clear()
    setIsLogin(false)
    router.replace('/(tabs)')
  }

  return (
    <View className="flex-1 bg-primary relative">

      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10
        }}
      >
        <View className="relative flex-row items-center justify-between px-5 mt-20 mb-5">

          <View className="left-1/2 -translate-x-1/2">
            <Image source={icons.logo} className="w-12 h-10" />
          </View>

          {isLogin && user ? (
            <>
              <TouchableOpacity className="w-10 h-10 bg-white rounded-full z-50"
                onPress={() => setShowMenu(!showMenu)}
              >
                <Image
                  source={{ uri: user.userImg }}
                  className="w-10 h-10 rounded-full" />
                <Text className="text-white">{user.userImg}</Text>
              </TouchableOpacity>
              {showMenu && (
                <View className="absolute top-12 right-0 bg-accent rounded-lg shadow-lg z-50 p-3 w-40">
                  <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                    <Text className="text-dark py-2">Profile</Text>
                    <View className="bg-black h-[1px] w-full"></View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => router.push('/')}>
                    <Text className="text-dark py-2">Wishlist</Text>
                    <View className="bg-black h-[1px] w-full"></View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleLogout()}>
                    <Text className="text-dark py-2">Logout</Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          ) : (
            <TouchableOpacity className="bg-accent rounded-full px-6 py-2"
              onPress={() => router.push('/(auth)/login')}
            >
              <Link href={`/(auth)/login`} asChild>
                <Text className="text-dark font-semibold text-base tracking-wide">Login</Text>
              </Link>
            </TouchableOpacity>
          )}
        </View>

        {moviesLoading || trendingLoading ? (
          <ActivityIndicator
            size='large'
            color='#0000ff'
            className="mt-10 self-center"
          />
        ) : moviesError || trendingError ? (
          <Text>Error: {moviesError?.message || trendingError?.message} </Text>
        ) : (
          <>
            <View className="flex-1 mt-5 ">
              <SearchBar
                onPress={() => router.push("/search")}
                placeholder='Search for a movie...'
              />
              {trendingMovies && (
                <View className="mt-10">
                  <Text className="text-lg text-white font-bold mt-3">Trending Movies</Text>
                  <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View className="w-4" />}
                    className="mt-3 mb-4"
                    data={trendingMovies}
                    renderItem={({ item, index }) => (
                      <TrendingMovieCard movie={item} index={index} />
                    )}
                    keyExtractor={(item) => item.movieId}
                  />
                </View>
              )}
              <>
                <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
                <FlatList
                  data={movies}
                  renderItem={({ item }) => (
                    <MovieCard
                      {...item}
                    />
                  )}
                  keyExtractor={(item) => item.id.toString()}
                  numColumns={3}
                  columnWrapperStyle={{
                    justifyContent: 'flex-start',
                    gap: 20,
                    paddingRight: 5,
                    marginBottom: 10
                  }}
                  className="mt-2 pb-32"
                  scrollEnabled={false}
                />
              </>
            </View>
          </>
        )
        }
      </ScrollView>
    </View>
  );
}
