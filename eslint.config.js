import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    plugins: { react },
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // Mark identifiers referenced only inside JSX (e.g. framer-motion's
      // <motion.div/>) as used, so no-unused-vars doesn't false-flag them.
      'react/jsx-uses-vars': 'error',
      'react/jsx-uses-react': 'off',
      // The react-hooks v7 experimental compiler rules over-fire on valid
      // patterns here: Date.now()/Math.random() inside event handlers, and
      // resetting derived UI state when filters change. Disable to avoid noise.
      'react-hooks/purity': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  {
    // Serverless API functions run on Node, not in the browser.
    files: ['api/**/*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
])
