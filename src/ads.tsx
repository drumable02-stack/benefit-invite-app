import { Text } from "react-native";
export const reward: null | (() => Promise<boolean>) = null;
export function Banner() {
  return (
    <Text style={{ color: "#66758a", fontSize: 12 }}>AD　·　테스트 광고</Text>
  );
}
