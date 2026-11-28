import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";
import { store } from "./store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <GestureHandlerRootView>
        <Stack>
          {/* <Stack.Screen name="index" options={{ title: "Home" }} />
            <Stack.Screen name="screens/details" options={{ title: "Details" }} />
            <Stack.Screen name="screens/about" options={{ title: "About" }} /> 
          */}
          <Stack.Screen
            name="(tabs)"
            options={{ title: "Home", headerShown: false }}
          ></Stack.Screen>
        </Stack>
      </GestureHandlerRootView>
    </Provider>
  );
}
