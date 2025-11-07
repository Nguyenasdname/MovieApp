import React from "react"
import { Modal, Text, TouchableOpacity, View } from "react-native"

interface PopupTypes {
    visible?: boolean,
    onClose?: () => void
    children?: React.ReactNode
}

const PopupNotice = ({ visible, onClose, children }: PopupTypes) => {
    return (
        <Modal transparent visible={visible} animationType="fade">
            <View className="flex-1 bg-black/50 justify-center items-center ">
                <View className="bg-primary p-5 border border-white rounded-xl w-4/5 shadow-md relative">
                    {children}
                    {onClose && (
                        <TouchableOpacity className="absolute top-[-10] left-[-10] self-center" onPress={onClose}>
                            <View className="w-10 h-10 bg-gray-300 rounded-full flex-1 justify-center items-center" >
                                <Text className="text-black font-extrabold text-2xl">x</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </Modal>
    )
}

export default PopupNotice