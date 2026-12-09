import type { ExpoConfig } from 'expo/config';

import pkg from './package.json';

// 버전은 package.json 하나 — 릴리스 파이프라인(release.mjs set-version)이 기록한다
const config: ExpoConfig = {
  name: 'Template',
  slug: 'template',
  version: pkg.version,
  scheme: 'template',
  orientation: 'portrait',
  // 라이트 고정 — 화면 배경이 흰색 고정. 다크 모드는 테마 도입 때 'automatic' 으로
  userInterfaceStyle: 'light',
  ios: { bundleIdentifier: 'com.example.template', supportsTablet: true },
  android: { package: 'com.example.template' },
  // 웹 = 정적 export (`pnpm build` — CI 가 번들이 만들어지는지 검증)
  web: { output: 'static' },
  plugins: ['expo-router', 'expo-status-bar'],
  // typedRoutes 는 `expo start` 때만 타입을 만든다 — CI 의 check-types 와 결과가 달라져 끈다
};

export default config;
