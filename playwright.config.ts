import test, { defineConfig, devices, expect } from '@playwright/test'
import path from 'path'
import { title } from 'process'

let isHeadless: boolean
if (process.argv.includes('--headed')) {
	isHeadless = false
} else if (process.argv.includes('--headless')) {
	isHeadless = true
} else {
	isHeadless = process.env.HEADLESS !== 'false'
}

const ENVS = {
	dev: 'dev',
	test: 'test',
	prod: 'prod',
}

const ENV_BASE_URLS = {
	[ENVS.dev]: 'https://www.dev.underarmour.in/',
	[ENVS.test]: 'https://www.test.underarmour.in/',
	[ENVS.prod]: 'https://www.underarmour.in/',
}

let baseURL
const clientCertificates = []
switch (process.env.NODE_ENV) {
	case ENVS.test:
		baseURL = ENV_BASE_URLS[ENVS.test]
		break
	case ENVS.dev:
		baseURL = ENV_BASE_URLS[ENVS.dev]
		break
	case ENVS.prod:
		baseURL = ENV_BASE_URLS[ENVS.prod]
		break
	default:
		baseURL = ENV_BASE_URLS[ENVS.prod]
		clientCertificates.push({
			origin: 'https://dev.underarmour.com:3000',
			certPath: '../under-armour/certificates/localhost.pem',
			keyPath: '../under-armour/certificates/localhost-key.pem',
		})
		break
}
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */

// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */

const timeouts = {
	test: parseInt(process.env.TEST_TIMEOUT || '180000'),
	expect: parseInt(process.env.EXPECT_TIMEOUT || '25000'),
}

export default defineConfig({
	testDir: './tests',
	/* Run tests in files in parallel */
	fullyParallel: true,
	/* Fail the build on CI if you accidentally left test.only in the source code. */
	forbidOnly: !!process.env.CI,
	/* Retry on CI only */
	retries: process.env.CI ? 2 : 0,
	/* Opt out of parallel tests on CI. */
	workers: process.env.CI ? 1 : undefined,
	/* Reporter to use. See https://playwright.dev/docs/test-reporters */
	outputDir: 'test-results/artifacts',
	reporter: [
		['html', { open: 'never', outputFolder: 'test-results/html-report' }],
		['allure-playwright', { resultsDir: 'test-results/allure-results' }],
		[
			'playwright-html',
			{
				testFolder: 'tests',
				title: 'Playwright HTML Report',
				embedAssets: true,
				embedAttachments: false,
				outputFolder: 'test-results/playwright-html',
				minifyAssets: true,
				startServer: false,
			},
		],
	],
	/* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
	timeout: timeouts.test,
	expect: {
		timeout: timeouts.expect,
	},
	use: {
		/* Base URL to use in actions like `await page.goto('')`. */
		// baseURL: 'http://localhost:3000',
		baseURL,
		clientCertificates,
		ignoreHTTPSErrors: true,

		/* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
		trace: 'retain-on-failure',
		screenshot: 'only-on-failure',
		video: 'retain-on-failure',
		headless: isHeadless,
		actionTimeout: 30000,
		navigationTimeout: 60000,
	},

	/* Configure projects for major browsers */
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
		},

		{
			name: 'firefox',
			use: { ...devices['Desktop Firefox'] },
		},

		{
			name: 'webkit',
			use: { ...devices['Desktop Safari'] },
		},

		/* Test against mobile viewports. */
		// {
		//   name: 'Mobile Chrome',
		//   use: { ...devices['Pixel 5'] },
		// },
		// {
		//   name: 'Mobile Safari',
		//   use: { ...devices['iPhone 12'] },
		// },

		/* Test against branded browsers. */
		// {
		//   name: 'Microsoft Edge',
		//   use: { ...devices['Desktop Edge'], channel: 'msedge' },
		// },
		// {
		//   name: 'Google Chrome',
		//   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
		// },
	],

	/* Run your local dev server before starting the tests */
	// webServer: {
	//   command: 'npm run start',
	//   url: 'http://localhost:3000',
	//   reuseExistingServer: !process.env.CI,
	// },
})
