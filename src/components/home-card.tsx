import Ionicons from "@react-native-vector-icons/ionicons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeCard() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    return (
        <TouchableOpacity style={{
            marginTop: 8,
        }}
            onPress={() => {
                navigation.navigate('cardDetails')
            }}>
            <View style={{
                flexDirection: 'row',
                borderWidth: 1,
                borderColor: 'grey',
                borderRadius: 12,
                padding: 8
            }}>
                <View style={{
                    width: '90%',
                }}>
                    <Text style={styles.cardTitle}>Titolo annuncio</Text>
                    <Text style={styles.cardCompanyName}>Azienda srl</Text>
                    <Text style={styles.cardCompanyAddress}>35100 Padova PD</Text>
                    {/* <Text style={styles.cardRAL}>20.000 - 40.000 all'anno</Text> */}
                    <View style={styles.cardRALContainer}>
                        <Text style={styles.cardRAL}>20.000 - 40.000 all'anno</Text>
                    </View>
                    <View style={{
                        flexDirection: 'row',
                        gap: 10
                    }}>
                        <View style={styles.cardCompetenceContainer}>
                            <Text style={styles.cardCompetence}>Tempo pieno</Text>
                        </View>
                        <View style={styles.cardCompetenceContainer}>
                            <Text style={styles.cardCompetence}>Weekend</Text>
                        </View>
                    </View>

                    {/* <Chip onPress={() => console.log('Pressed')}>Example Chip</Chip> */}
                </View>
                <View style={{
                    width: '10%',
                    alignItems: 'center'
                }}>
                    <TouchableOpacity style={{
                        marginBottom: 22,
                        paddingTop: 6
                    }}>

                        <Ionicons name={'bookmark-outline'} size={18} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name={'remove-circle-outline'} size={18} />

                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    cardTitle: {
        fontFamily: 'Roboto',
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 6
    },
    cardCompanyName: {
        fontWeight: '400'
    },
    cardCompanyAddress: {
        fontWeight: '400'
    },
    cardRAL: {
        fontWeight: '500',
        fontSize: 12,
        lineHeight: 12
        // backgroundColor: 'red'
    },
    cardCompetence: {
        fontWeight: '500',
        fontSize: 12,
        lineHeight: 12
        // backgroundColor: 'red'
    },
    cardCompetenceContainer: {
        display: 'flex',
        backgroundColor: '#e4f7e6',
        alignSelf: 'flex-start',
        padding: 8,
        borderRadius: 6,
    },
    cardRALContainer: {
        display: 'flex',
        backgroundColor: '#f1f3f4',
        alignSelf: 'flex-start',
        padding: 8,
        borderRadius: 6,
        marginBottom: 6
    },
    contentContainer: {
        justifyContent: 'flex-start',
        width: '100%',
        paddingTop: 26,
        paddingLeft: 22,
        paddingRight: 22
    },
    contentTitle: {
        fontFamily: 'Roboto',
        fontSize: 24,
        alignItems: 'flex-start',
        lineHeight: 46
    },
    contentSubtitle: {
        fontFamily: 'Roboto',
        fontSize: 16,
        alignItems: 'flex-start'
    },
});