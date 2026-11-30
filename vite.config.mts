import { defineConfig, type Plugin } from 'vite';

// GitHub Pages는 정적 파일 서버라 SPA 폴백이 없다.
// 빌드된 index.html을 경로별 진입 파일로도 내보내 /mentor-app/mentors 같은 직접 접근을 살린다.
const PAGES_ENTRIES = ['mentors/index.html', '404.html'];

function pagesEntries(): Plugin {
  return {
    name: 'pages-entries',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (!index || index.type !== 'asset') {
          this.error('pages-entries: bundle에 index.html이 없다');
        }
        for (const fileName of PAGES_ENTRIES) {
          this.emitFile({ type: 'asset', fileName, source: index.source });
        }
      },
    },
  };
}

// base는 빌드에만 적용한다. (배포 경로 /mentor-app/)
// dev 서버는 '/'를 유지해야 Playwright baseURL(http://localhost:5173)이 그대로 동작한다.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/mentor-app/' : '/',
  plugins: [pagesEntries()],
}));
