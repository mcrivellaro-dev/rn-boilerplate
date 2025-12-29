import Ionicons from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import {
  Button,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  setModalVisible: Function;
  selectedWork: any;
  setShowSkillPage: Function;
  selectedSkillIndex: number;
  handleSkill: Function;
}

export function SetSkillPage({
  setModalVisible,
  selectedWork,
  setShowSkillPage,
  selectedSkillIndex,
  handleSkill,
}: Props) {
  // console.log('XXX', selectedWork.skills[selectedSkillIndex]);
  const [skillOwned, setSkillOwned] = useState(
    selectedWork.skills[selectedSkillIndex].skillOwned,
  );
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.iconContainer}>
          <Pressable onPress={() => setModalVisible(false)}>
            <Ionicons
              name={'chevron-back'}
              size={22}
            />
          </Pressable>
        </View>
      </View>
      <View style={styles.contentWrapper}>
        <Text style={styles.contentTitleSkill}>
          Indica se hai esperienza in:
        </Text>
        <Text style={styles.contentTitleSelectedSkill}>
          {selectedWork.skills[selectedSkillIndex].skillTitle}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'center',
            paddingHorizontal: 32,
          }}
        >
          <TouchableOpacity
            style={styles.answerButtonContainerLeft}
            onPress={() => {
              setSkillOwned(true);
              handleSkill(true);
            }}
          >
            {skillOwned && (
              <Ionicons
                name={'checkmark'}
                size={18}
              />
            )}
            <Text>Sì</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.answerButtonContainerRight}
            onPress={() => {
              setSkillOwned(false);
              handleSkill(false);
            }}
          >
            {!skillOwned && (
              <Ionicons
                name={'close'}
                size={18}
              />
            )}
            <Text>No</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Button
        onPress={() => {
          setShowSkillPage(false);
        }}
        title={'close'}
      ></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'column' },
  headerContainer: {
    flexDirection: 'row',
    marginBottom: 22,
    padding: 16,
  },
  answerButtonContainerLeft: {
    borderWidth: 1,
    width: 120,
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    borderRightWidth: 0,
  },
  answerButtonContainerRight: {
    borderWidth: 1,
    width: 120,
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    borderRightWidth: 1,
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
    paddingHorizontal: 16,
  },
  contentWrapperContainer: {
    // paddingHorizontal: 12,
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
  },
  contentTitleSkill: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: '500',
    alignItems: 'flex-start',
    lineHeight: 34,
  },
  contentTitleSelectedSkill: {
    fontFamily: 'Roboto',
    fontSize: 24,
    fontWeight: 'bold',
    alignItems: 'flex-start',
    lineHeight: 34,
    marginBottom: 16,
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
