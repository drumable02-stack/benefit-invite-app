# 돈버는 초대모아

Node 24에서 `npm ci` 후 `npm start`로 실행합니다. 웹은 w, Android 개발 빌드는 `npx expo run:android`를 사용합니다.

## 환경 설정

루트 .env에 설정하고 Expo를 다시 시작합니다.

- EXPO_PUBLIC_SUPABASE_URL 및 EXPO_PUBLIC_SUPABASE_ANON_KEY가 없으면 메모리에서 예시 초대장을 사용합니다. 재시작하면 초기화됩니다. 내 초대장과 이미 받은 초대장은 배정에서 제외됩니다.
- 새 Supabase 프로젝트에서 익명 로그인을 활성화하고 SQL Editor에서 supabase/schema.sql을 한 번 실행합니다. 익명 세션을 잃으면 내 목록에 다시 접근할 수 없습니다.
- EXPO_PUBLIC_ADMOB_APP_ID, EXPO_PUBLIC_ADMOB_BANNER_ID, EXPO_PUBLIC_ADMOB_REWARDED_ID를 모두 지정하고 Android 앱을 다시 빌드하면 실제 광고를 사용합니다. 웹과 미설정 환경에서는 2초 후 모의 보상을 지급합니다. 광고 완료 여부는 클라이언트에서 확인합니다. 직접 RPC 호출까지 제한하려면 서버 측 광고 검증이 추가로 필요합니다.
- 보상 안내는 제공된 예시입니다. 출시 전 각 서비스의 최신 조건과 금액을 확인하세요.

## 검증

`npm run typecheck`, `npm run lint`, `npm test`, `npx expo export --platform android --platform web`
