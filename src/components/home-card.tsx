import Ionicons from "@react-native-vector-icons/ionicons";
import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Work {
    title: string,
    companyName: string,
    companyAddress: string,
    ral: string,
    easyCandidate?: boolean,
    favourite: boolean,
    skills: Skill[]
}

interface Skill {
    skillTitle: string,
    skillOwned: boolean
}

export type Props = {
    work: Work;
};

export default function HomeCard(props: Props) {
    const navigation = useNavigation<NativeStackNavigationProp<any>>()
    const { work } = props
    const { colors } = useTheme()
    const [favourite, setFavourite] = useState(false)
    const [hidden, setHidden] = useState(false)

    return (
        <>
            {
                !hidden && <TouchableOpacity style={{ marginTop: 8 }}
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
                            <Text style={styles.cardTitle}>{work.title}</Text>
                            <Text style={styles.cardCompanyName}>{work.companyName}</Text>
                            <Text style={styles.cardCompanyAddress}>{work.companyAddress}</Text>
                            {/* <Text style={styles.cardRAL}>20.000 - 40.000 all'anno</Text> */}
                            <View style={styles.cardRALContainer}>
                                <Text style={styles.cardRAL}>{work.ral}</Text>
                            </View>
                            <View style={{
                                flexWrap: 'wrap',
                                flexDirection: 'row',
                                gap: 6,

                            }}>
                                {
                                    work.skills.map((skill, index) => {
                                        return (
                                            <View style={styles.cardCompetenceContainer} key={index}>
                                                {
                                                    skill.skillOwned && <Ionicons name={'checkmark'} size={18} />
                                                }
                                                <Text style={styles.cardCompetenceTime}>{skill.skillTitle}</Text>
                                            </View>
                                        )
                                    })
                                }
                            </View>
                            {work.easyCandidate && <TouchableOpacity
                                onPress={() => { }}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: 6
                                }}>
                                <Ionicons size={13} name="send" color={colors.primary} />
                                <Text style={{
                                    fontSize: 13
                                }}>Candidati facilmente</Text>
                            </TouchableOpacity>}
                        </View>
                        <View style={{
                            width: '10%',
                            alignItems: 'center'
                        }}>
                            <TouchableOpacity
                                onPress={() => setFavourite(!favourite)}
                                style={{
                                    marginBottom: 22,
                                    paddingTop: 6
                                }}>

                                {favourite && <Ionicons name={'bookmark'} size={22} />}
                                {!favourite && <Ionicons name={'bookmark-outline'} size={22} />}
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Ionicons
                                    onPress={() => { setHidden(true) }}
                                    name={'remove-circle-outline'}
                                    size={22} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
            }
            {
                hidden && <View style={{
                    flexDirection: 'column',
                    borderWidth: 1,
                    borderColor: 'grey',
                    borderRadius: 12,
                    padding: 8,
                    backgroundColor: '#ecf2ff',
                    marginTop: 8
                }}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ width: '10%', paddingTop: 8 }}>
                            <Ionicons name={'remove-circle-outline'} size={18} />
                        </View>
                        <View style={{ width: '90%', gap: 8 }}>
                            <Text style={styles.cardTitle}>Annuncio nascosto</Text>
                            <Text>Non ti mostreremo più questo annuncio</Text>
                            <TouchableOpacity onPress={() => {
                                setHidden(false)
                            }}>
                                <Text style={{
                                    color: colors.primary
                                }}>Annulla</Text>
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Text style={{
                                    color: colors.primary
                                }}>Aggiorna preferenze di lavoro</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            }
        </>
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
    },
    cardCompetence: {
        fontWeight: '500',
        fontSize: 12,
        lineHeight: 12
    },
    cardCompetenceTime: {
        fontWeight: '500',
        fontSize: 12,
        lineHeight: 12
    },
    cardCompetenceContainer: {
        display: 'flex',
        backgroundColor: '#e4f7e6',
        alignSelf: 'flex-start',
        padding: 8,
        borderRadius: 6,
        flexDirection: 'row'
    },
    cardSkillContainer: {
        display: 'flex',
        backgroundColor: '#f8dcf3ff',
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