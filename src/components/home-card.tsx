import Ionicons from "@react-native-vector-icons/ionicons";
import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const iconSize = 18

interface Work {
    title: string,
    companyName: string,
    companyAddress: string,
    ral: string,
    easyCandidate?: boolean,
    favourite?: boolean,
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
    const [favourite, setFavourite] = useState(work.favourite)
    const [hidden, setHidden] = useState(false)

    return (
        <>
            {
                !hidden && <TouchableOpacity style={styles.cardWrapper}
                    onPress={() => {
                        navigation.navigate('cardDetails')
                    }}>
                    <View style={styles.cardContainer}>
                        <View style={styles.cardContentLeft}>
                            <Text style={styles.cardTitle}>{work.title}</Text>
                            <Text style={styles.cardCompanyName}>{work.companyName}</Text>
                            <Text style={styles.cardCompanyAddress}>{work.companyAddress}</Text>
                            <View style={styles.cardRALContainer}>
                                <Text style={styles.cardRAL}>{work.ral}</Text>
                            </View>
                            <View style={styles.skillsContainer}>
                                {
                                    work.skills.map((skill, index) => {
                                        return (
                                            <View style={styles.cardCompetenceContainer} key={index}>
                                                {
                                                    skill.skillOwned && <Ionicons name={'checkmark'} size={iconSize} />
                                                }
                                                <Text style={styles.cardCompetenceTime}>{skill.skillTitle}</Text>
                                            </View>
                                        )
                                    })
                                }
                            </View>
                            {work.easyCandidate && <TouchableOpacity
                                onPress={() => { }}
                                style={styles.easyApplyWrapper}>
                                <Ionicons size={13} name="send" color={colors.primary} />
                                <Text style={styles.easyApplyText}>Candidati facilmente</Text>
                            </TouchableOpacity>}
                        </View>
                        <View style={styles.cardContentRight}>
                            <TouchableOpacity
                                onPress={() => setFavourite(!favourite)}
                                style={styles.setFavouriteButton}>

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
                hidden && <View style={styles.hiddenCardContainer}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={styles.hiddenCardContentLeft}>
                            <Ionicons name={'remove-circle-outline'} size={iconSize} />
                        </View>
                        <View style={styles.hiddenCardContentRight}>
                            <Text style={styles.cardTitle}>Annuncio nascosto</Text>
                            <Text>Non ti mostreremo più questo annuncio</Text>
                            <TouchableOpacity onPress={() => {
                                setHidden(false)
                            }}>
                                <Text style={stylesWithProps(colors.primary).hiddenCardButtontext}>Annulla</Text>
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Text style={stylesWithProps(colors.primary).hiddenCardButtontext}>Aggiorna preferenze di lavoro</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            }
        </>
    )
}

const stylesWithProps = (colors?: any) => StyleSheet.create({
    hiddenCardButtontext: {
        color: colors ? colors.primary : 'red'
    }
})

const styles = StyleSheet.create({
    setFavouriteButton: {
        marginBottom: 22,
        paddingTop: 6
    },
    easyApplyText: {
        fontSize: 13
    },
    easyApplyWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6
    },
    skillsContainer: {
        flexWrap: 'wrap',
        flexDirection: 'row',
        gap: 6,
    },
    hiddenCardContentLeft: {
        width: '10%',
        paddingTop: 8
    },
    hiddenCardContentRight: {
        width: '90%',
        gap: 8
    },
    cardContentRight: {
        width: '10%',
        alignItems: 'center'
    },
    cardContentLeft: {
        width: '90%',
    },
    cardWrapper: {
        marginTop: 8
    },
    hiddenCardContainer: {
        flexDirection: 'column',
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 12,
        padding: 8,
        backgroundColor: '#ecf2ff',
        marginTop: 8
    },
    cardContainer: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 12,
        padding: 8
    },
    cardTitle: {
        fontFamily: 'Roboto',
        fontSize: 20,
        fontWeight: '700',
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
        flexDirection: 'row',
        height: 32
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