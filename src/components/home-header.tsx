import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, StyleSheet, TouchableOpacity, useWindowDimensions, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function HomeHeader() {
    const { colors } = useTheme();
    const { height, width, scale, fontScale } = useWindowDimensions();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    return (
        <View style={{
            ...styles.headerContainer,
            width: width - 32,
            elevation: 0, // remove shadow on Android
            shadowOpacity: 0, // remove shadow on iOS
        }}>
            <View style={styles.logoContainer}>
                <Image
                    source={require('../assets/react-icon.png')}
                    style={styles.image} />
            </View>
            <View style={styles.notificationButtonContainer}>
                <TouchableOpacity onPress={() => {
                    navigation.navigate('notifications')
                }}>
                    <Ionicons name={'notifications'} size={26} color={colors.text} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    headerContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: 0,
        padding: 0,
    },
    logoContainer: {
        flex: 1,
        height: '100%',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    image: {
        width: 44,
        height: 38,
        maxWidth: 44,
        maxHeight: 42
    },
    notificationButtonContainer: {
        flex: 1,
        height: '100%',
        alignItems: 'flex-end',
        justifyContent: 'center',
    }
})