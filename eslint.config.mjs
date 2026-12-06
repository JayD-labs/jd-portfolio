import astro from 'eslint-plugin-astro';
import tsParser from '@typescript-eslint/parser';

export default [
  { ignores: ['dist/**', '.astro/**', '.generated-public/**', 'node_modules/**', 'assets/**', 'axiom/**', 'vault/**', 'test-results/**', 'playwright-report/**', 'lighthouse-reports/**'] },
  ...astro.configs['flat/recommended'],
  { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: tsParser } } },
  { files: ['src/**/*.ts'], languageOptions: { parser: tsParser }, rules: { 'no-unreachable':'error', 'no-dupe-keys':'error', 'no-var':'error', 'prefer-const':'error', eqeqeq:'error' } },
  {
    files: ['**/*.mjs'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: { process:'readonly', console:'readonly', Buffer:'readonly', URL:'readonly', fetch:'readonly', setTimeout:'readonly' } },
    rules: { 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], 'no-undef':'error', 'no-unreachable':'error', 'no-dupe-keys':'error', 'no-var':'error', 'prefer-const':'error', eqeqeq:'error' }
  },
  { files: ['src/scripts/contact-mail.mjs'], languageOptions: { globals: { document:'readonly', FormData:'readonly' } } },
  { files: ['tests/browser/**/*.mjs'], languageOptions: { globals: { document:'readonly', window:'readonly', getComputedStyle:'readonly' } } }
];
