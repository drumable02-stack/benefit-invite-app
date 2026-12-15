import { Text } from "react-native";
const banner = process.env.EXPO_PUBLIC_ADMOB_BANNER_ID?.trim();
const unit = process.env.EXPO_PUBLIC_ADMOB_REWARDED_ID?.trim();
const sdk: typeof import("react-native-google-mobile-ads") | null =
  process.env.EXPO_PUBLIC_ADMOB_APP_ID?.trim() && banner && unit
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- avoid loading native module in test mode
    ? require("react-native-google-mobile-ads")
    : null;
export function Banner() {
  if (!sdk || !banner) return <Text>AD　·　테스트 광고</Text>;
  return (
    <sdk.BannerAd
      unitId={banner}
      size={sdk.BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
    />
  );
}
export const reward =
  sdk && unit
    ? () =>
        new Promise<boolean>((resolve, reject) => {
          const ad = sdk.RewardedAd.createForAdRequest(unit);
          let earned = false;
          function fail() {
            ad.removeAllListeners();
            reject(Error("광고를 불러오지 못했어요"));
          }
          ad.addAdEventListener(sdk.RewardedAdEventType.LOADED, () => {
            ad.show().catch(fail);
          });
          ad.addAdEventListener(sdk.RewardedAdEventType.EARNED_REWARD, () => {
            earned = true;
          });
          ad.addAdEventListener(sdk.AdEventType.ERROR, fail);
          ad.addAdEventListener(sdk.AdEventType.CLOSED, () => {
            ad.removeAllListeners();
            resolve(earned);
          });
          ad.load();
        })
    : null;
