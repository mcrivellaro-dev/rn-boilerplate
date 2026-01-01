import Ionicons from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useWorks } from '../app-state-context';
import { useTheme } from '@react-navigation/native';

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

  console.log('works screen', works);

  return (
    <View style={styles.container}>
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
  );
}

const styles = StyleSheet.create({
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
