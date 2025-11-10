import { View, Text, Image, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import React from 'react';
import { useGet } from '@/hooks/useGet';
import { subscriptionInterface, User } from '@/interfaces/interfaces';
import { Link, useRouter } from 'expo-router';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';

const UserPackageScreen = () => {
    const router = useRouter()
    const {
        data: user,
        loading: userLoading,
    } = useGet<User>('/users/profile');

    const {
        data: subscription,
        loading: subscriptionLoading,
    } = useGet<subscriptionInterface>('/subscription');

    if (userLoading || subscriptionLoading) {
        return (
            <View className="flex-1 bg-primary justify-center items-center">
                <ActivityIndicator size="large" color="#ffffff" />
            </View>
        );
    }

    // Format date using native JavaScript
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });
    };

    return (
        <View className="flex-1 bg-primary p-4 relative">
            <Image source={images.bg} className="absolute w-full z-0" />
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
            <Text className="text-2xl font-bold text-white mb-4 mt-40">Your Subscription</Text>
            {subscription ? (
                <View className="bg-white rounded-lg shadow-md p-4 flex-row">
                    {/* Package image */}
                    <Image
                        source={{ uri: subscription.movie_packageId.packageImg }}
                        className="w-32 h-32 rounded-lg mr-4"
                        resizeMode="cover"
                        onError={() => Alert.alert('Error', 'Failed to load package image.')}
                    />
                    <View className="flex-1">
                        {/* Package name */}
                        <Text className="text-xl font-bold text-gray-800">
                            {subscription.movie_packageId.packageName}
                        </Text>
                        {/* Price */}
                        <Text className="text-base text-gray-600">
                            Price: ${subscription.movie_packageId.price.toLocaleString()}
                        </Text>
                        {/* Expiry date */}
                        <Text className="text-base text-gray-600">
                            Expires: {formatDate(subscription.expiresAt)}
                        </Text>
                        {/* Status */}
                        <Text
                            className={`text-base ${new Date(subscription.expiresAt) < new Date() ? 'text-red-500' : 'text-green-500'
                                }`}
                        >
                            {new Date(subscription.expiresAt) < new Date() ? 'Expired' : 'Active'}
                        </Text>
                        {/* Benefits */}
                        <Text className="text-base text-gray-600 mt-2">
                            Benefits: {subscription.movie_packageId.benefits}
                        </Text>
                    </View>
                </View>
            ) : (
                <View className="flex-1 justify-center items-center">
                    <Text className="text-white text-lg">
                        You haven&apos;t subscribed to any package yet.
                    </Text>
                    <Link href="/other_tab/packageMovie" className="mt-4 bg-white px-4 py-2 rounded-lg">
                        <Text className="text-primary font-bold">View Packages</Text>
                    </Link>
                </View>
            )}
        </View>
    );
};

export default UserPackageScreen;