import { test, expect } from '@fixtures/set-up-fixtures'

test.describe('Under Armour test cases', async () => {
	test('Should click on logo', async ({
		page,
		logger,
		setUpHomePage,
		homepageActions,
		underArmourHomeData,
	}) => {
		await test.step('Launch Under Armour Home Page', async () => {
			logger.info('Launched home page sucessfully ', setUpHomePage)
		})

		test.step('Click on Under Armour Logo and verify', async () => {
			await homepageActions.clickOnUnderArmourLogo()
			await expect(page).toHaveTitle(underArmourHomeData.TITLE)
		})
	})
})
