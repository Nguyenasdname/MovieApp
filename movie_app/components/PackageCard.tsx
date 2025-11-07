import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { moviePackage } from '@/interfaces/interfaces'
import { images } from '@/constants/images'


const PackageCard = ({ item }: { item: moviePackage }) => {
    return (
        <Link href={`/other_tab/qrScreen?packageId=${item._id}`} asChild>
            <TouchableOpacity className="w-80 relative pl-2 pr-2 mb-[100px] border border-white">
                {/* Ảnh đại diện gói phim */}
                <View className="w-full h-[270px] bg-primary border border-black rounded-t-lg overflow-hidden mb-2">
                    <Image
                        source={{ uri: item.packageImg }} // hoặc item.image nếu có
                        className="w-full h-full"
                        resizeMode="contain"
                    />
                </View>

                {/* Nội dung gói phim */}
                <View className="bg-black/30 p-2 rounded-b-lg items-start">
                    <Text className="text-sm font-bold text-light-200 text-center" numberOfLines={2}>
                        {item.packageName}
                    </Text>
                    <Text className="text-xs text-start text-light-200 mt-1">
                        {item.benefits}
                    </Text>
                    <Text className="text-xs text-light-200 text-center mt-1">
                        {item.durations} days
                    </Text>
                    <Text className="text-xs text-light-200 text-center mt-1">
                        {item.price.toLocaleString()}₫
                    </Text>
                </View>
            </TouchableOpacity>
        </Link>
    )
}

export default PackageCard