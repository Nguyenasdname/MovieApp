import { View, Text, FlatList, ActivityIndicator, Alert, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useGet } from '@/hooks/useGet';
import { paymentRevenueInterface } from '@/interfaces/interfaces';
import { images } from '@/constants/images';
import { useRouter } from 'expo-router';

const RevenueScreen = () => {
    const [filter, setFilter] = useState<'today' | 'month' | 'year' | 'all'>('today'); // Default filter: today
    const { data: payments, loading, error } = useGet<paymentRevenueInterface[]>('/payment/revenue');
    const router = useRouter();

    if (error) {
        Alert.alert('Error', 'Failed to load payments.');
        return null;
    }

    if (loading) {
        return (
            <View className="flex-1 bg-primary justify-center items-center">
                <ActivityIndicator size="large" color="#ffffff" />
            </View>
        );
    }

    const filteredPayments = payments?.filter((payment) => {
        const paymentDate = new Date(payment.createdAt);
        const today = new Date();
        today.setHours(0, 0, 0, 0); 

        switch (filter) {
            case 'today':
                return paymentDate.toDateString() === today.toDateString();
            case 'month':
                return (
                    paymentDate.getMonth() === today.getMonth() &&
                    paymentDate.getFullYear() === today.getFullYear()
                );
            case 'year':
                return paymentDate.getFullYear() === today.getFullYear();
            case 'all':
                return true; 
            default:
                return true;
        }
    }) || [];

    const totalRevenue = filteredPayments.reduce((sum, payment) => sum + payment.paymentAmount, 0);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const renderPayment = ({ item }: { item: paymentRevenueInterface }) => (
        <View className="bg-white rounded-lg shadow-md p-4 m-2 flex-row justify-between items-center">
            <View className="flex-1">
                <Text className="text-lg font-bold text-gray-800">
                    ${item.paymentAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </Text>
                <Text className="text-sm text-gray-600">{item.paymentMethod}</Text>
                <Text className="text-sm text-gray-500">{formatDate(item.createdAt)}</Text>
            </View>
        </View>
    );

    return (
        <View className="flex-1 bg-primary p-4 relative">
            <Image source={images.bg} className="flex-1 absolute w-[500px] z-0" resizeMode="cover" />
            <TouchableOpacity
                className="absolute top-10 left-0 right-0 mx-5 bg-black/40 py-3.5 flex-row items-center justify-center z-50 w-[50px] rounded-full"
                onPress={router.back}
            >
                <Text className="text-white">←</Text>
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-white mb-4 mt-24">Revenue Dashboard</Text>

            <View className="flex-row justify-around mb-6">
                {(['today', 'month', 'year', 'all'] as const).map((tab) => (
                    <Text
                        key={tab}
                        className={`px-4 py-2 rounded-lg font-bold ${filter === tab ? 'bg-white text-primary' : 'text-white bg-transparent'
                            }`}
                        onPress={() => setFilter(tab)}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </Text>
                ))}
            </View>

            <View className="bg-white rounded-lg shadow-md p-6 mb-6 items-center">
                <Text className="text-lg text-gray-600">Total Revenue ({filter})</Text>
                <Text className="text-4xl font-bold text-green-600 mt-2">
                    ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </Text>
            </View>

            {/* Payments List (show recent 5) */}
            <Text className="text-xl font-bold text-white mb-2">Recent Payments</Text>
            <FlatList
                data={filteredPayments.slice(0, 5)} // Limit to 5 recent
                renderItem={renderPayment}
                keyExtractor={(item) => item._id}
                contentContainerStyle={{ paddingBottom: 20 }}
                ListEmptyComponent={
                    <Text className="text-white text-center text-lg">No payments in this period.</Text>
                }
            />
        </View>
    );
};

export default RevenueScreen;