// import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, StyleSheet, Button, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export function HomeScreen() {
    const insets = useSafeAreaInsets();
    const navigation: any = useNavigation()
    const { t, i18n } = useTranslation();

    useEffect(() => {
        // i18n.changeLanguage('en');
    }, [])


    return (
        <View style={{
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
            paddingRight: insets.right,
            backgroundColor: 'white'

        }}>
            <Text style={{
                fontFamily: 'Roboto',
                fontSize: 24,
            }}>Home Screen</Text>
            <Text style={styles.text1}>{t('tabs.myWorks')}</Text>
            <Text style={styles.text2}>Home Screen</Text>
            {/* <Image source={require('../assets/react-icon.png')} />; */}
            {/* <Link screen="Details">Go to Details</Link> */}
            <Button title={'profile'} onPress={() => {
                navigation.navigate('profile', { name: 'Jane' })
            }}></Button>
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