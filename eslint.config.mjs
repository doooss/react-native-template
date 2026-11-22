// eslint-config-expo(flat) + import 정렬 + prettier. TS 규칙은 TS 파일에만
// (typescript-eslint 플러그인을 등록하는 expo 설정이 TS 파일에 적용된다).
import expoConfig from 'eslint-config-expo/flat.js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: [
      '**/node_modules/**',
      '.expo/**',
      'dist/**',
      'dist-spec/**',
      'web-build/**',
      'ios/**',
      'android/**',
      'coverage/**',
      'test-results/**',
      'playwright-report/**',
      'expo-env.d.ts',
      // 공용 CLI 도구 (BE · FE 템플릿과 같은 파일) — node:test 로 검사, 앱 lint 대상 아님
      '.github/**',
      'scripts/**',
    ],
  },
  ...expoConfig,
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  eslintPluginPrettierRecommended,
];
