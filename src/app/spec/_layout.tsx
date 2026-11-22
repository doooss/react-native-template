import { Redirect, Stack } from 'expo-router';

// 컴포넌트 사양 미리보기 (/spec/components/<name>) — `pnpm spec:shots` 의 웹 export
// (EXPO_PUBLIC_SPEC_PREVIEW=1, 빌드 시 인라인)에서만 렌더. 그 외 빌드(앱 · 웹)는 홈으로 보낸다.
export default function SpecPreviewLayout() {
  if (process.env.EXPO_PUBLIC_SPEC_PREVIEW !== '1')
    return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
