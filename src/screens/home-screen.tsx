// import { Button } from '@react-navigation/elements';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation, useTheme } from '@react-navigation/native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, StyleSheet, Button, Image, TextInput, useWindowDimensions, Platform, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { decrement, increment } from '../features/counter/counterSlice'
import { useDispatch, useSelector } from 'react-redux';
import { useAppDispatch, useAppSelector } from '../hooks';



export function HomeScreen() {
    const insets = useSafeAreaInsets();
    const navigation: any = useNavigation()
    const { t, i18n } = useTranslation();
    const { colors } = useTheme();
    const { height, width, scale, fontScale } = useWindowDimensions();
    const count = useAppSelector(state => state.counter.value)
    const dispatch = useAppDispatch()
    const placeholderValue = "Padova, Veneto Veneto"


    useEffect(() => {
        // i18n.changeLanguage('en');
    }, [])


    return (
        <View style={{
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 8,
            paddingBottom: insets.bottom,
            // paddingLeft: insets.left,
            // paddingRight: insets.right,
            backgroundColor: 'white',
            marginTop: 0

        }}>
            <View style={{
                display: 'flex',
                flexDirection: 'row',
                width,
                justifyContent: 'center',
                paddingLeft: 22,
                paddingRight: 22
            }}>
                <TouchableOpacity
                    onPress={() => {
                        console.log('ON PRESS')
                    }}
                    style={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'row',
                        borderWidth: 1,
                        borderTopLeftRadius: 10,
                        borderBottomLeftRadius: 10,
                        borderColor: 'grey',
                        alignItems: 'center',
                        paddingLeft: 8,
                        maxWidth: (width / 2) - 22,
                    }}>
                    <Ionicons name={'search-outline'} size={18} />
                    <TextInput
                        placeholder="Cerca"
                        style={{ color: colors.text }}
                        placeholderTextColor={colors.text}

                        editable={false}
                        selectTextOnFocus={false}
                    />

                </TouchableOpacity>
                <View style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    borderWidth: 1,
                    borderTopRightRadius: 10,
                    borderBottomRightRadius: 10,
                    borderLeftWidth: 0,
                    borderColor: 'grey',
                    alignItems: 'center',
                    paddingLeft: 12,
                    maxWidth: (width / 2 - 22)
                }}>
                    <Ionicons name={'search-outline'} size={18} />

                    <TextInput
                        numberOfLines={1}
                        placeholder={placeholderValue.length >= 10 ? placeholderValue.slice(0, 10) + "..." : placeholderValue}
                        style={{
                            color: colors.text,
                            overflow: 'hidden'
                        }}
                        placeholderTextColor={colors.text}
                    />
                </View>
            </View>

            <Text style={{
                fontFamily: 'Roboto',
                fontSize: 24,
            }}>Home Screen</Text>
            {/* <Text style={styles.text1}>{t('tabs.myWorks')}</Text>
            <Text style={styles.text2}>Count: {count}</Text> */}
            {/* <Image source={require('../assets/react-icon.png')} />; */}
            {/* <Link screen="Details">Go to Details</Link> */}
            {/* <Button title={'increment'} onPress={() => {
                dispatch(increment())
                // navigation.navigate('profile', { name: 'Jane' })
            }}></Button> */}
            {/* <Button title={'decrement'} onPress={() => {
                dispatch(decrement())
                // navigation.navigate('profile', { name: 'Jane' })
            }}></Button> */}
        </View>
    );
}

const styles = StyleSheet.create({
    text1: {
        fontFamily: 'Roboto',
        fontSize: 24,
    },
    text2: {
        fontFamily: 'Roboto-Italic',
        fontSize: 32,
    },
    text3: {
        fontFamily: 'Roboto',
        fontSize: 32
    },
});