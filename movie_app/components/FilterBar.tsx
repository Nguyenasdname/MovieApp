import React from 'react'
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native'

interface FilterBarProps<T> {
    title: string
    items: T[]
    selected: (string | number)[]
    onChange: (updated: (string | number)[]) => void
    getLabel: (item: T) => string
    getValue: (item: T) => string | number
    getIcon?: (item: T) => string | undefined
}

function FilterBar<T>({
    title,
    items,
    selected,
    onChange,
    getLabel,
    getValue,
    getIcon,
}: FilterBarProps<T>) {
    const toggleSelection = (value: string | number) => {
        if (selected.includes(value)) {
            onChange(selected.filter((item) => item !== value))
        } else {
            onChange([...selected, value])
        }
    }

    return (
        <View className="mb-4 ">
            <Text className="text-base font-semibold text-black mb-2">{title}</Text>
            <FlatList
                data={items}
                keyExtractor={(item) => String(getValue(item))}
                horizontal={true}
                contentContainerStyle={{ paddingBottom: 12 }}
                renderItem={({ item }) => {
                    const label = getLabel(item)
                    const value = getValue(item)
                    const icon = getIcon?.(item)
                    const isSelected = selected.includes(value)

                    return (
                        <TouchableOpacity
                            onPress={() => toggleSelection(value)}
                            className={`flex-row items-center px-4 py-2 mr-3 mb-3 rounded-full border ${isSelected ? 'bg-primary border-white' : 'bg-white border-primary'
                                }`}
                        >
                            {icon && <Image source={{ uri: icon }} className="w-4 h-4 mr-2" />}
                            <Text className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-black'}`}>
                                {label}
                            </Text>
                        </TouchableOpacity>
                    )
                }}
            />
        </View>
    )
}

export default FilterBar
