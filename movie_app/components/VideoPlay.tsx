import { ResizeMode, Video } from 'expo-av'
import { Dimensions, View } from 'react-native'
import { WebView } from 'react-native-webview'

const VideoPlay = ({ uri }: { uri: string }) => {
    const videoWidth = Dimensions.get('window').width
    const videoHeight = (videoWidth * 9) / 16

    return (
        <View style={{ width: videoWidth, height: videoHeight }}>
            <WebView
                source={{ uri: uri }}
                allowsFullscreenVideo
                mediaPlaybackRequiresUserAction={false}
                className='w-full h-full'
            />
        </View>
    )
}

export default VideoPlay