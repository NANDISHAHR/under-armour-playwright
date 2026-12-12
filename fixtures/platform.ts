import { test as base } from '@playwright/test'

export type Platform = 'web' | 'mobile'
type PlatformFixtures = {
	platform: Platform
}

export const test = base.extend<PlatformFixtures>({
	platform: async ({}, use, testInfo) => {
		const projectName = testInfo.project.name.toLowerCase()
		const platform: Platform = projectName.includes('Mobile') ? 'mobile' : 'web'

		await use(platform)
	},
})
