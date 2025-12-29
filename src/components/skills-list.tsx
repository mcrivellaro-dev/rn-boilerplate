import Ionicons from '@react-native-vector-icons/ionicons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Skill {
  // TODO as import
  skillTitle: string;
  skillOwned: boolean;
}

interface Props {
  skills: Skill[];
  isDetailScreen: boolean;
  setShowSkillPage?: any;
  setSelectedSkillIndex?: any;
  handleNewSkillValue?: Function;
  setModalVisible?: Function;
}

export function SkillsList({
  skills,
  isDetailScreen,
  setShowSkillPage,
  setSelectedSkillIndex,
  handleNewSkillValue,
  setModalVisible,
}: Props) {
  return (
    <View style={styles.skillsContainer}>
      {skills.map((skill: Skill, index: number) => {
        return (
          <TouchableOpacity
            activeOpacity={isDetailScreen ? 0.5 : 1}
            style={[
              styles.cardCompetenceContainer,
              !skill.skillOwned ? styles.skillNotOwned : {},
            ]}
            key={index}
            onPress={() => {
              if (!isDetailScreen && setModalVisible) {
                setModalVisible(true);
                return;
              }
              if (setShowSkillPage) {
                setShowSkillPage(true);
                setSelectedSkillIndex(index);
              }
            }}
          >
            {skill.skillOwned && !isDetailScreen && (
              <Ionicons
                name={'checkmark'}
                size={18}
              />
            )}
            <Text style={styles.cardCompetenceTime}>{skill.skillTitle}</Text>
            {isDetailScreen && (
              <Ionicons
                name={'chevron-down'}
                size={18}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  skillsContainer: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 6,
  },
  cardCompetenceContainer: {
    display: 'flex',
    backgroundColor: '#e4f7e6',
    alignSelf: 'flex-start',
    padding: 8,
    borderRadius: 6,
    flexDirection: 'row',
    height: 32,
  },
  skillNotOwned: {
    backgroundColor: '#f3f2f1',
  },
  cardCompetenceTime: {
    fontWeight: '500',
    fontSize: 12,
    lineHeight: 12,
  },
});
