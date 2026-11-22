import { defineConfig } from '@playwright/test';

// 사양 스크린샷 전용 (docs/specs/{screens,components}/*.md → 같은 폴더 assets/*.png).
// 앱을 웹(react-native-web)으로 정적 export 해 찍는다 — 시뮬레이터 없이 CI 에서도 같은 결과.
// EXPO_PUBLIC_SPEC_PREVIEW=1 export 에서만 컴포넌트 미리보기 라우트(/spec/components/*)가 열린다.
// 외부 서버를 쓰려면 SPEC_SHOTS_BASE_URL 지정 (그 서버가 무엇을 띄우는지는 호출자 책임).
const PORT = Number(process.env.SPEC_SHOTS_PORT ?? 3124);
const EXTERNAL = process.env.SPEC_SHOTS_BASE_URL;
const BASE_URL = EXTERNAL ?? `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: './e2e',
  testMatch: /spec-shots\.spec\.ts$/,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: 'list',
  outputDir: './test-results',
  use: { baseURL: BASE_URL },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: EXTERNAL
    ? undefined
    : {
        command: `EXPO_PUBLIC_SPEC_PREVIEW=1 pnpm exec expo export --platform web --output-dir dist-spec --clear && node e2e/serve-static.mjs dist-spec ${PORT}`,
        url: BASE_URL,
        // 같은 포트에 이미 무언가 떠 있으면 재사용하지 않고 실패 → 이미지 출처가 항상 이번 export
        reuseExistingServer: false,
        timeout: 240_000,
        stdout: 'ignore',
        stderr: 'pipe',
      },
});
