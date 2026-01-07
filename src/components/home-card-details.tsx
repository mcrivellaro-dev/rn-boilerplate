import Ionicons from '@react-native-vector-icons/ionicons';
import {
  Alert,
  Button,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SkillsList } from './skills-list';
import { useReducer, useState } from 'react';
import { SetSkillPage } from './set-skill-page';

export function HomeCardDetailsModal({
  modalVisible,
  setModalVisible,
  selectedWork = undefined,
  selectedSkillIndex,
  setSelectedSkillIndex,
  handleNewSkillValue,
}: any) {
  const [showSkillPage, setShowSkillPage] = useState(false);
  // const [selectedSkillIndex, setSelectedSkillIndex] = useState(-1);
  // const [skills, dispatch] = useReducer(
  //   skillsReducer,
  //   selectedWork ? selectedWork.skills : [],
  // );

  const handleSkill = (skillOwned: boolean) => {
    // console.log('SKILL OWNED', skillOwned);
    // // dispatch({ type: 'incremented_age' });
    // // dispatch({ type: 'EDIT_SKILL', action})
    // console.log('SEL WORK: ', selectedWork);
    // console.log('SEL SKILL INDEX: ', selectedSkillIndex);
    // setShowSkillPage(false);
    handleNewSkillValue(skillOwned);
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={modalVisible}
      onRequestClose={() => {
        setShowSkillPage(false);
        setModalVisible(false);
      }}
    >
      {showSkillPage && (
        <SetSkillPage
          setModalVisible={setModalVisible}
          selectedWork={selectedWork}
          setShowSkillPage={setShowSkillPage}
          selectedSkillIndex={selectedSkillIndex}
          handleSkill={handleSkill}
        />
      )}
      {!showSkillPage && (
        <View style={{
          // backgroundColor: 'rgba(0,0,0,0.5)',
        }}>
          <View style={styles.container}>
            <View style={styles.headerContainer}>
              <View style={styles.iconContainerLeft}>
                <Pressable onPress={() => setModalVisible(false)}>
                  <Ionicons
                    name={'chevron-back'}
                    size={22}
                  />
                </Pressable>
              </View>
              <View style={styles.iconContainerRight}>
                <Ionicons
                  name={'share-outline'}
                  size={22}
                />
                <Ionicons
                  name={'bookmark-outline'}
                  size={22}
                />
              </View>
            </View>
            <View style={styles.contentWrapper}>
              <Text style={styles.contentTitle}>
                Sviluppatore Frontend Angular
              </Text>
              <Text style={styles.contentSubtitle}>Azienda Srl</Text>
            </View>
            <View style={styles.contentWrapper}>
              <View style={styles.contentWrapperContainer}>
                <Text style={styles.contentTitleJob}>Job details</Text>
                <View style={{ flexDirection: 'row', paddingBottom: 12 }}>
                  <View style={{ width: '10%' }}>
                    <Ionicons
                      name={'cash'}
                      size={22}
                    />
                  </View>
                  <View style={{ width: '90%' }}>
                    <Text style={{ fontWeight: 'bold' }}>
                      2.000 € - 5.000 € al mese
                    </Text>
                    <Text>
                      Supporto allo sviluppo professionale, computer aziendale
                    </Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', paddingBottom: 12 }}>
                  <View style={{ width: '10%' }}>
                    <Ionicons
                      name={'time-outline'}
                      size={22}
                    />
                  </View>
                  <View style={{ width: '90%' }}>
                    <Text style={{ fontWeight: 'bold' }}>
                      Tempo determinato, contratto con partita IVA, tempo pieno
                    </Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <View style={{ width: '10%' }}>
                    <Ionicons
                      name={'location'}
                      size={22}
                    />
                  </View>
                  <View style={{ width: '90%' }}>
                    <Text style={{ fontWeight: 'bold' }}>
                      Remoto in 35100 Padova
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <View style={{ ...styles.contentWrapper, paddingTop: 12 }}>
              <Text style={styles.contentTitleAnalisys}>
                Analisi delle competenze
              </Text>
              <Text
                style={{
                  ...styles.contentSubtitle,
                  fontSize: 12,
                  marginBottom: 12,
                }}
              >
                Corrispondenza tra il tuo profilo e le qualifiche per la posizione
              </Text>
              <View style={styles.contentWrapperContainer}>
                <View style={{ flexDirection: 'row', paddingBottom: 12 }}>
                  <View style={{ width: '10%' }}>
                    <Ionicons
                      name={'calculator-outline'}
                      size={22}
                    />
                  </View>
                  <View style={{ width: '90%' }}>
                    <Text style={styles.skillsTitle}>Competenze</Text>
                    <SkillsList
                      skills={selectedWork.skills}
                      isDetailScreen
                      setShowSkillPage={setShowSkillPage}
                      setSelectedSkillIndex={setSelectedSkillIndex}
                      handleNewSkillValue={handleNewSkillValue}
                    />
                    {/* <Text>
                  Supporto allo sviluppo professionale, computer aziendale
                </Text> */}
                  </View>
                </View>
              </View>
            </View>

            {/* <Pressable onPress={() => setModalVisible(!modalVisible)}>
          <Text>Hide Modal</Text>
        </Pressable> */}
          </View>
        </View>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    // top: '50%',
    // height: '50%',
    backgroundColor: 'white'
  },
  headerContainer: {
    flexDirection: 'row',
    marginBottom: 22,
    padding: 16,
  },
  iconContainer: { width: '100%' },
  iconContainerLeft: { width: '50%' },
  iconContainerRight: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    gap: 12,
  },
  contentWrapper: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#d2d2d2',
  },
  contentWrapperContainer: {
    paddingHorizontal: 12,
  },
  skillsTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  contentTitle: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: '700',
    alignItems: 'flex-start',
    lineHeight: 34,
    paddingHorizontal: 16,
  },
  contentTitleSkill: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: '500',
    alignItems: 'flex-start',
    lineHeight: 34,
    paddingHorizontal: 16,
  },
  contentTitleSelectedSkill: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: 'bold',
    alignItems: 'flex-start',
    lineHeight: 34,
    paddingHorizontal: 16,
  },
  contentTitleAnalisys: {
    fontFamily: 'Roboto',
    fontSize: 22,
    fontWeight: '700',
    alignItems: 'flex-start',
    lineHeight: 34,
    paddingHorizontal: 16,
  },
  contentTitleJob: {
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '700',
    alignItems: 'flex-start',
    lineHeight: 34,
    paddingVertical: 12,
  },
  contentSubtitle: {
    fontFamily: 'Roboto',
    fontWeight: '400',
    fontSize: 16,
    alignItems: 'flex-start',
    paddingHorizontal: 16,
  },
  skillsContainer: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 6,
  },
});
