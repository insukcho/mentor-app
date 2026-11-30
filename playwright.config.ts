import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  projects: [
    {
      // 개발 서버(base '/')에서 도는 기능 테스트
      name: 'chromium',
      testIgnore: '**/e2e/deploy.spec.ts',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:5173' },
    },
    {
      // 배포 빌드(dist)를 GitHub Pages와 같은 방식으로 서빙해서 확인하는 테스트
      name: 'pages',
      testMatch: '**/e2e/deploy.spec.ts',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4173/mentor-app/' },
    },
  ],
  webServer: [
    {
      command: 'npm run dev',
      url: 'http://localhost:5173',
      reuseExistingServer: false,
    },
    {
      command: 'npm run build && node scripts/serve-pages.mjs',
      url: 'http://localhost:4173/mentor-app/',
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
});
