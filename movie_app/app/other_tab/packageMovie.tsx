import PackageCard from '@/components/PackageCard';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { useGet } from '@/hooks/useGet';
import { moviePackage } from '@/interfaces/interfaces';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, FlatList, ActivityIndicator } from 'react-native';

const PackageMovie = () => {
    const router = useRouter()
    const {
        data: moviePackages,
        loading
    } = useGet<moviePackage[]>('/movie_package')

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
            <View className='mt-10 px-4 items-center justify-center'>
                <FlatList
                    data={moviePackages}
                    keyExtractor={(item, index) => index.toString()}
                    numColumns={1}
                    renderItem={({ item }) =>
                        <PackageCard item={item} />
                    }
                    contentContainerStyle={{
                        paddingBottom: 20
                    }}
                />
            </View>
        </View>
    );
}

export default PackageMovie