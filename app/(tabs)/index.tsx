import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Text, View } from 'react-native';

const Tab = createMaterialTopTabNavigator();

export default function foryou() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Suggested} />
      <Tab.Screen name="Liked" component={Liked} />
      <Tab.Screen name="Library" component={Library} />
    </Tab.Navigator>
  );
}

const Suggested = () => {
    return (
        <View><Text>Suggested</Text></View>
    )
}

const Liked = () => {
    return (
        <View><Text>Liked</Text></View>
    )
}

const Library = () => {
    return (
        <View><Text>Library</Text></View>
    )
}