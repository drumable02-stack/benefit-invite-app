module.exports = {
  name: "돈버는 초대모아 - 알뜰폰·쇼핑·앱테크",
  slug: "benefit-invite",
  scheme: "benefitinvite",
  android: { package: "com.foreston.benefitinvite" },
  plugins: [
    "expo-router",
    [
      "react-native-google-mobile-ads",
      {
        androidAppId:
          process.env.EXPO_PUBLIC_ADMOB_APP_ID?.trim() ||
          "ca-app-pub-3940256099942544~3347511713",
      },
    ],
  ],
  web: { bundler: "metro" },
};
