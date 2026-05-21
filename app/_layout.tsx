import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function Layout() {
  return (
    <GestureHandlerRootView>
        <Stack
        // See React Navigation documentation for more information on available screenOptions: https://reactnavigation.org/docs/headers/#sharing-common-options-across-screens
        screenOptions={{
            headerShown: false,
        }}>
        {/* Optionally configure static options outside the route.*/}
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(settings)/accountinfo" options={{headerShown: true, headerTitle: "Account Info", headerBackTitle: "back"}} />
        </Stack>
    </GestureHandlerRootView>
  );
}
