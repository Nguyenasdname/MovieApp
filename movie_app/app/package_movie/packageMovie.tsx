import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, FlatList } from 'react-native';

const moviePackages = [
    {
        packageName: 'Gói Cơ Bản',
        durations: 30,
        price: 99000,
        benefits: 'Xem phim HD không quảng cáo',
    },
    {
        packageName: 'Gói Nâng Cao',
        durations: 90,
        price: 199000,
        benefits: 'Xem phim Full HD + tải về',
    },
    {
        packageName: 'Gói VIP',
        durations: 180,
        price: 299000,
        benefits: 'Xem phim 4K + ưu đãi đặc biệt',
    },
];

const PackageMovie = () => {
    const router = useRouter()
    return (
        <View className='bg-primary flex-1'>
            <Image source={images.bg} className="flex-1 absolute w-full z-0"
                resizeMode='cover' />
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
            </View>

            <FlatList
                data={moviePackages}
                renderItem={({ item }) => (
                    <PackageMovie />
                )}
                keyExtractor={(item, index) => index.toString()}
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
        </View>
    );
}

export default PackageMovie