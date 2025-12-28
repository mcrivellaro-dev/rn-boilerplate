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
import { useState } from 'react';

export function HomeCardDetailsModal(props: any) {
  const { modalVisible, setModalVisible, selectedWork = undefined } = props;
  const [showSkillPage, setShowSkillPage] = useState(false);
  console.log('SELECTED WORK IN MODAL', selectedWork);
  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}
    >
      {showSkillPage && (
        <View>
          <Text>SELECT</Text>
          <Button
            onPress={() => {
              setShowSkillPage(false);
            }}
            title={'close'}
          ></Button>
        </View>
      )}
      {!showSkillPage && (
        <View style={{ flexDirection: 'column' }}>
          <View style={{ flexDirection: 'row', marginBottom: 22, padding: 16 }}>
            <View style={{ width: '50%' }}>
              <Pressable onPress={() => setModalVisible(false)}>
                <Ionicons
                  name={'chevron-back'}
                  size={22}
                />
              </Pressable>
            </View>
            <View
              style={{
                width: '50%',
                flexDirection: 'row',
                alignItems: 'flex-end',
                justifyContent: 'flex-end',
                gap: 12,
              }}
            >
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
            <View style={{ paddingHorizontal: 12 }}>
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
            <View style={{ paddingHorizontal: 12 }}>
              <View style={{ flexDirection: 'row', paddingBottom: 12 }}>
                <View style={{ width: '10%' }}>
                  <Ionicons
                    name={'calculator-outline'}
                    size={22}
                  />
                </View>
                <View style={{ width: '90%' }}>
                  <Text style={{ fontWeight: 'bold', marginBottom: 12 }}>
                    Competenze
                  </Text>
                  <SkillsList
                    skills={selectedWork.skills}
                    isDetailScreen
                    setShowSkillPage={setShowSkillPage}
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
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  contentWrapper: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#d2d2d2',
  },
  contentTitle: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: '700',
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
