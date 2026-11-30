import { defineConfig } from 'vite';

// GitHub Pages 배포 경로(/mentor-app/)는 빌드에만 적용한다.
// dev 서버는 '/'를 유지해야 Playwright baseURL(http://localhost:5173)이 그대로 동작한다.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/mentor-app/' : '/',
}));
