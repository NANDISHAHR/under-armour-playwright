import { expect, Page } from '@playwright/test'
import { Platform } from '@fixtures/platform'
import { getUnderArmourPageLocators } from '../locators/homePage.locators'

export const homePageActions = (page: Page, platform: Platform) => {
	const homePageLocators = getUnderArmourPageLocators(page, platform)

	const homePageLogo = homePageLocators.homePage.underArmourLogo
	const homePageNavigationList = (name: string) =>
		homePageLocators.homePage.navigationLink(name)

	return {
		clickOnUnderArmourLogo: async () => {
			await expect(homePageLogo).toBeVisible()
			await homePageLogo.click()
		},

		clickOnNavigationMenuList: async (name: string) => {
			await expect(homePageNavigationList(name)).toBeVisible()
			await homePageNavigationList(name).click()
			await expect(page).toHaveURL(name)
		},
	}
}
