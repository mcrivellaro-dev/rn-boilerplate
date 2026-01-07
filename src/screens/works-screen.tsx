import Ionicons from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import {
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import { useWorks } from '../app-state-context';
import { useTheme } from '@react-navigation/native';

interface WorkOption {
  title: string
  icon: any
  color: string
}

const workOptions: WorkOption[] = [
  { title: 'Colloquio in corso ', icon: 'calendar-outline', color: 'green' },
  { title: 'Offerta ricevuta', icon: 'thumbs-up', color: 'green' },
  { title: 'Assunzione effettuata', icon: 'person', color: 'green' },
  { title: 'Candidato non selezionato dal datore di lavoro', icon: 'close', color: 'red' },
  { title: 'Non mi interessa più', icon: 'thumbs-down', color: 'red' },
]

const filters = [
  {
    name: 'Salvati',
    quantity: 1,
    status: 1,
  },
  {
    name: 'Candidatura inviata',
    quantity: 18,
    status: 2,
  },
  {
    name: 'colloqui',
    quantity: 0,
    status: 3,
  },
];

export function WorksScreen() {
  const { height, width, scale, fontScale } = useWindowDimensions();
  const { works, setWorks } = useWorks();
  const { colors } = useTheme();
  const [selectedFilter, setSelectedFilter] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);


  console.log('works screen', works);

  return (
    <View style={{
      flex: 1,
    }}>

      <View style={styles.container}>
        <Modal isVisible={modalVisible}
          statusBarTranslucent
          backdropTransitionOutTiming={1} // removes flickering
          onBackdropPress={() => setModalVisible(false)}
          style={{
            // backgroundColor: 'red',
            position: 'relative',
            padding: 0,
            margin: 0,
            justifyContent: "flex-end",
            width: width,
          }}>
          <View style={{
            // flex: 1,
            height: '50%',
            // marginBottom: 60,
            borderRadius: 12,
            borderBottomEndRadius: 0,
            borderBottomStartRadius: 0,
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexDirection: 'column',
            backgroundColor: 'white',
            padding: 0,
            margin: 0,
            width: '100%'
            // marginBottom: 80
          }}>
            <View style={{
              // backgroundColor: 'yellow',
              justifyContent: 'flex-start',
              alignItems: 'center',
              flex: 1,
              margin: 0,
              // paddingHorizontal: 40,
              paddingTop: 20,
              width
            }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                width
              }}>
                <View style={{
                  paddingHorizontal: 20,
                  width: 220,

                }}>
                  <Text style={{
                    textAlign: 'center',
                    alignSelf: 'center',
                    fontWeight: '700',
                    fontSize: 18,
                    lineHeight: 28

                  }}>Aggiorna stato candidatura</Text>
                </View>

                <View style={{
                  position: 'absolute',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 48,
                  paddingRight: 22,
                  top: 12,
                  right: 0
                }}>
                  <Pressable onPress={() => setModalVisible(false)}>
                    <Ionicons
                      name={'close'}
                      size={22}
                    />
                  </Pressable>
                </View>
              </View>
              <View style={{
                width: width - 22,
                paddingTop: 16,
                gap: 12
              }}>
                {workOptions.map((option, index) => {
                  return (
                    <TouchableOpacity style={styles.optionContainerRow} key={index} onPress={() => setModalVisible(false)}>
                      <View style={[styles.optionIcon, {
                        backgroundColor: option.color,
                      }]}>
                        <Ionicons
                          name={option.icon}
                          size={16}
                          color={'white'}
                        />
                      </View>
                      <Text>{option.title}</Text>
                    </TouchableOpacity>
                  )
                })}
              </View>
            </View>
          </View>
        </Modal>

        <View style={{ height: 60 }}>
          <ScrollView
            contentContainerStyle={styles.filtersContainer}
            horizontal={true}
          >
            {filters.map((filter, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.filterTextContainer,
                    selectedFilter === index ? styles.selected : {},
                  ]}
                  onPress={() => setSelectedFilter(index)}
                >
                  <Text
                    style={[
                      styles.filtertext,
                      selectedFilter === index ? styles.selectedText : {},
                    ]}
                  >
                    {filter.name}
                  </Text>
                  <View style={styles.filtertextNumberContainer}>
                    <Text>{filter.quantity}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* <Text>Works Screen</Text> */}
        <ScrollView
          contentContainerStyle={{
            flexDirection: 'column',
            paddingRight: 12,
            paddingLeft: 12,
            gap: 8,
          }}
        >
          {works &&
            works
              .filter(
                (work: any) =>
                  selectedFilter === work.status || selectedFilter === 0,
              )
              .map((work: any, index: number) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={{
                      borderWidth: 1,
                      borderRadius: 6,
                      padding: 12,
                      width: width - 24,
                    }}
                  >
                    {/* <Text>{work.status}</Text> */}
                    <View
                      style={{
                        minHeight: 100,
                        paddingLeft: 12,

                        flexDirection: 'row',
                      }}
                    >
                      <View style={{ width: '90%', paddingBottom: 12 }}>
                        {work.applicationSent && (
                          <View
                            style={{
                              backgroundColor: 'azure',
                              alignSelf: 'flex-start',
                              padding: 4,
                              marginTop: 12,
                              marginBottom: 12,
                              borderRadius: 6,
                            }}
                          >
                            <Text
                              style={{
                                fontSize: 12,
                                color: colors.primary,
                                fontWeight: '600',
                              }}
                            >
                              Candidatura inviata
                            </Text>
                          </View>
                        )}
                        <View style={{ gap: 4 }}>
                          <Text
                            style={{
                              fontFamily: 'Roboto',
                              fontSize: 20,
                              fontWeight: '700',
                              marginBottom: 6,
                            }}
                          >
                            {work.title}
                          </Text>
                          <Text>{work.companyName}</Text>
                          <Text>indirizzo azienda</Text>
                          {work.applicationSent && (
                            <Text style={{ fontWeight: 300 }}>
                              Candidatura inviata su indeed oggi
                            </Text>
                          )}
                        </View>
                      </View>
                      <View
                        style={{
                          width: '10%',
                          alignItems: 'flex-start',
                          paddingTop: 12,
                        }}
                      >
                        <TouchableOpacity hitSlop={12}>
                          <Ionicons
                            name={'ellipsis-vertical'}
                            size={22}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: '100%',
                        borderWidth: 1,
                        borderRadius: 6,
                        paddingVertical: 6,
                      }}
                      onPress={() => setModalVisible(true)}
                    >
                      <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
                        AGGIORNA STATO
                      </Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}

          {/* <Text>work card</Text>
        <Text>work card</Text> */}
        </ScrollView>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  optionContainerRow: {
    flexDirection: 'row',
    paddingHorizontal: 22,
    gap: 12,
    marginBottom: 12,
  },
  optionIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
    height: 26,
    width: 26
  },
  container: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    backgroundColor: 'white',
  },
  filtersContainer: {
    flexDirection: 'row',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 12,
  },
  filtertext: {
    // lineHeight: 22,
    marginRight: 8,
  },
  filtertextNumberContainer: {
    // lineHeight: 22,
    backgroundColor: 'aliceblue',
    height: 28,
    width: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterTextContainer: {
    marginRight: 12,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 22,
    flexDirection: 'row',
    borderColor: '#5e5e5e',
  },
  selected: {
    backgroundColor: '#5e5e5e',
  },
  selectedText: {
    color: 'white',
  },
});
