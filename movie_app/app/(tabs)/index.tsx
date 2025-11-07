import LoginDisplay from "@/components/LoginDisplay";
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
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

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

          <LoginDisplay />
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
