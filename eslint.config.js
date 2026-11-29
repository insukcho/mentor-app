const js = require('@eslint/js');
const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  {
    ignores: [
      'dist/',
      'test-results/',
      'playwright-report/',
      // 검사 대상은 src/와 tests/뿐이다. 루트의 설정 파일은 제외한다.
      '*.config.js',
      '*.config.ts',
    ],
  },
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
  },
);
