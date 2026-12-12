import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config(
	{
		ignores: [
			'node_modules/**',
			'test-results/**',
			'playwright-report/**',
			'blob-report/**',
			'allure-results/**',
			'allure-report/**',
			'html-report/**',
			'logs/**',
		],
	},
	{
		...js.configs.recommended,
		files: ['**/*.{js,mjs,cjs}'],
		languageOptions: {
			...js.configs.recommended.languageOptions,
			globals: {
				process: 'readonly',
				__dirname: 'readonly',
				console: 'readonly',
				module: 'readonly',
				require: 'readonly',
			},
		},
	},
	...tseslint.configs.recommended,
)
