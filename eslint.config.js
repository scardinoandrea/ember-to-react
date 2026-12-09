// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';

// No eslint-plugin-react (not in the approved dependency list): the two security rules the
// architecture needs (react/no-danger, react/forbid-dom-props: style) are expressed with
// no-restricted-syntax instead.
const noDangerNoStyle = {
  'no-restricted-syntax': [
    'error',
    {
      selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
      message: 'dangerouslySetInnerHTML is forbidden (architecture 3.5, XSS).',
    },
    {
      selector: "JSXOpeningElement[name.name=/^[a-z]/] > JSXAttribute[name.name='style']",
      message: 'Inline style attributes are blocked by the CSP (architecture 7.3). Use a class.',
    },
  ],
};

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '.claude/worktrees/**',
      '**/dist/**',
      'site/src/generated/**',
      'site/src/routeTree.gen.ts',
      // .gts/.hbs need an Ember parser; samples-ember is checked by Glint (ember-tsc) instead.
      'samples/ember/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    languageOptions: { globals: { ...globals.node } },
  },
  {
    files: ['site/**/*.{ts,tsx}', 'samples/react/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.strict.rules,
      ...noDangerNoStyle,
      // Scrollable code blocks must be keyboard-focusable (WCAG 2.1.1); tab panels take focus on deep links.
      'jsx-a11y/no-noninteractive-tabindex': ['error', { tags: ['pre'], roles: ['tabpanel'] }],
    },
  },
  {
    // Playwright fixtures and specs are not React code.
    files: ['site/e2e/**/*.ts', 'site/playwright.config.ts'],
    languageOptions: { globals: { ...globals.node } },
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
  {
    files: ['site/public/**/*.js'],
    languageOptions: { globals: { ...globals.browser } },
  },
);
