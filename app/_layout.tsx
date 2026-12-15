import { Tabs } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Provider, blue } from "../src/state";
import { Banner } from "../src/ads";
export default function Root() {
  const safe = useSafeAreaInsets();
  return (
    <Provider>
      <View style={{ flex: 1, paddingTop: safe.top, backgroundColor: "white" }}>
        <Tabs
          safeAreaInsets={{ bottom: 0 }}
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: blue,
            tabBarStyle: { height: 62, paddingBottom: 7, paddingTop: 5 },
          }}
        >
          {["초대장 받기", "초대장 등록", "내 초대장"].map((title, i) => (
            <Tabs.Screen
              key={title}
              name={["index", "register", "mine"][i]}
              options={{
                title,
                tabBarIcon: ({ color }) => (
                  <Ionicons
                    name={(["mail", "add-circle", "person"] as const)[i]}
                    size={23}
                    color={color}
                  />
                ),
              }}
            />
          ))}
        </Tabs>
        <View
          style={{
            paddingBottom: safe.bottom,
            alignItems: "center",
            justifyContent: "center",
            minHeight: 50 + safe.bottom,
            backgroundColor: "#F6F8FC",
          }}
        >
          <Banner />
        </View>
      </View>
    </Provider>
  );
}
