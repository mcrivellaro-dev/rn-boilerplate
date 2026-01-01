// import { Button } from '@react-navigation/elements';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation, useTheme } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  Button,
  Image,
  TextInput,
  useWindowDimensions,
  Platform,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { decrement, increment } from '../features/counter/counterSlice'
// import { useDispatch, useSelector } from 'react-redux';
// import { useAppDispatch, useAppSelector } from '../hooks';
import HomeCard from '../components/home-card';
import { mokedWorks } from '../mocks/mocked-works';
import { getWorks } from '../services/api';
import { useAuth, useWorks, WorksProvider } from '../app-state-context';
import { useAppDispatch, useAppSelector } from '../hooks';
import { HomeCardDetailsModal } from '../components/home-card-details';

export function HomeScreen() {
  const count = useAppSelector(state => state.counter.value);
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const navigation: any = useNavigation();
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();
  const { height, width, scale, fontScale } = useWindowDimensions();
  const placeholderValue = 'Padova, Veneto Veneto'; // TODO
  const [worksList, setWorksList] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [modalVisible, setModalVisible] = useState(true);

  const [selectedSkillIndex, setSelectedSkillIndex] = useState(-1);

  const { user, setUser } = useAuth();
  const { works, setWorks } = useWorks();

  const getPlaceholderValue = () => {
    return placeholderValue.length >= 12
      ? placeholderValue.slice(0, 12) + '...'
      : placeholderValue;
  };

  const fetchWorksList = async () => {
    const response = await getWorks();
    if (response) {
      setWorksList(response);
      setWorks(response);
    }
  };

  useEffect(() => {
    // i18n.changeLanguage('en');
    // setWorksList([])
    fetchWorksList();
    setUser({ userId: 'crivetest' });
  }, []);

  useEffect(() => {
    // console.log('USER', user);
    // console.log('WORKS', works);
  }, [user, works]);

  useEffect(() => {
    if (works) {
      // console.log('current work', works[currentIndex]);
      // console.log('current skill index', selectedSkillIndex);
    }
  }, [selectedSkillIndex]);

  const handleNewSkillValue = (value: boolean) => {
    console.log('current work', worksList[currentIndex]);
    console.log('current skill index', selectedSkillIndex);

    console.log('NEW VALUE', value);

    if (currentIndex > -1 && selectedSkillIndex > -1) {
      const newWorksList = [...worksList];
      const workToChange = { ...worksList[currentIndex] };
      // newWorksList.splice(currentIndex, 1);
      // console.log('NEW WORKS LIST', newWorksList);
      // console.log('workTochange', workToChange);
      workToChange.skills[selectedSkillIndex].skillOwned = value;
      newWorksList[currentIndex] = workToChange;
      setWorksList(newWorksList);
    }
  };

  return (
    <View style={{ ...styles.pageContainer, paddingBottom: insets.bottom }}>
      {currentIndex >= 0 && (
        <HomeCardDetailsModal
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          selectedWork={works ? works[currentIndex] : null}
          selectedSkillIndex={selectedSkillIndex}
          setSelectedSkillIndex={setSelectedSkillIndex}
          handleNewSkillValue={handleNewSkillValue}
        />
      )}

      <ScrollView>
        <View style={styles.inputsContainer}>
          <View style={styles.inputsWrapper}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                navigation.navigate('search');
              }}
              style={{ ...styles.leftInput, maxWidth: width }}
            >
              <View style={styles.inputButton}>
                <Ionicons
                  name={'search-outline'}
                  size={18}
                />
                <TextInput
                  placeholder="Cerca"
                  placeholderTextColor={colors.text}
                  editable={false}
                  selectTextOnFocus={false}
                  style={{ color: colors.text }}
                />
              </View>

              <View style={styles.lineWrapper}>
                <View style={styles.line}></View>
              </View>

              <View style={styles.inputButton}>
                <Ionicons
                  name={'search-outline'}
                  size={18}
                  style={{ paddingLeft: 6 }}
                />
                <TextInput
                  numberOfLines={1}
                  placeholder={getPlaceholderValue()}
                  placeholderTextColor={colors.text}
                  editable={false}
                  style={{ color: colors.text }}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.contentTitle}>{t('homescreen.title')}</Text>
          <Text style={styles.contentSubtitle}>{t('homescreen.subTitle')}</Text>

          {worksList.map((work, index) => {
            return (
              <HomeCard
                work={work}
                key={index}
                index={index}
                setCurrentIndex={setCurrentIndex}
                currentIndex={currentIndex}
                setModalVisible={setModalVisible}
              />
            );
          })}
        </View>
      </ScrollView>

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
  contentContainer: {
    justifyContent: 'flex-start',
    width: '100%',
    paddingTop: 12,
    paddingLeft: 22,
    paddingRight: 22,
  },
  contentTitle: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: '700',
    alignItems: 'flex-start',
    lineHeight: 46,
  },
  contentSubtitle: {
    fontFamily: 'Roboto',
    fontWeight: '400',
    fontSize: 16,
    alignItems: 'flex-start',
  },
  line: {
    width: 1,
    backgroundColor: 'grey',
    height: 22,
  },
  lineWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 2,
  },
  pageContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 8,
    backgroundColor: 'white',
    marginTop: 0,
  },
  inputsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingLeft: 22,
    paddingRight: 22,
    backgroundColor: 'white',
    marginBottom: 12,
  },
  inputsWrapper: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    elevation: 6,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  inputButton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
  },
  leftInput: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 10,
    borderBottomLeftRadius: 10,
    borderRightWidth: 1,
    borderColor: 'grey',
    alignItems: 'center',
    paddingLeft: 8,
    paddingRight: 8,
  },
});
