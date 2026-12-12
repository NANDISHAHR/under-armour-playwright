import { expect } from '@playwright/test'
import { test as base } from './utils-fixtures'

export type SetUpResult = {
	isSetUpComplete: boolean
}

export const test = base.extend<{ setUpHomePage: SetUpResult }>({
	setUpHomePage: async ({ page, logger }, use) => {
		await page.goto('')
		logger.info('Sucessfully loaded Under Armour homepage')
		await use({ isSetUpComplete: true })
	},
})

export { expect }
