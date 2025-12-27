import { useEffect } from "react";
import { Dimensions, Text, useWindowDimensions, View } from "react-native";
import { useAuth, useWorks, WorksProvider } from "../app-state-context";
import { WebView } from 'react-native-webview';
const animation = require('../assets/animation.svg');

const screenDimensions = Dimensions.get('screen');

export function MessagesScreen() {
    const { works } = useWorks();
    const { user } = useAuth();
    const { height, width, scale, fontScale } = useWindowDimensions();

    console.log('DIMENSION', screenDimensions.width * screenDimensions.scale)

    useEffect(() => {
        // console.log('USER in messages', user)
        // console.log('WORKS in messages', works)
    }, [])


    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>
            <Text>Messages Screen</Text>
            <View style={{
                backgroundColor: 'red',
                width: '100%',
                height: 300,

            }}>
                <WebView
                    scalesPageToFit={false}
                    originWhitelist={['*']}
                    domStorageEnabled={true}
                    // source={{ uri: 'https://cdn.svgator.com/images/2023/03/animated-green-astronaut-helmet.svg' }}
                    source={animation}
                    style={{
                        width: width,
                    }}
                />
            </View>
            {/*  */}
        </View>
    );
}

// export const MessagesScreenWithWorks = () => {
//     return <WorksProvider>
//         <MessagesScreen />
//     </WorksProvider>
// }