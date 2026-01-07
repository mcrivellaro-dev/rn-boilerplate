import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { TabIcon } from './tab-icon';

export function AppTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: 'white',
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        let iconName: any = 'home';

        if (route.name === 'home') {
          iconName = isFocused ? 'home' : 'home-outline';
        } else if (route.name === 'profile') {
          iconName = isFocused ? 'body' : 'body-outline';
        } else if (route.name === 'works') {
          iconName = isFocused ? 'bookmark' : 'bookmark-outline';
        } else if (route.name === 'messages') {
          iconName = isFocused
            ? 'chatbox-ellipses'
            : 'chatbox-ellipses-outline';
        }

        const label: any =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        return (
          <TabIcon
            key={index}
            label={label}
            options={options}
            route={route}
            isFocused={isFocused}
            navigation={navigation}
            iconName={iconName}
          />
        );
      })}
    </View>
  );
}
