import { type Page } from '@playwright/test'
import type { UnderArmourPageLocators } from './homePage.type'
import { commonHelpers } from '@utils/helper'

const UNDER_ARMOUR_LOCATORS = {
	homePageLocators: (page: Page) => ({
		underArmourLogo: page.getByRole('link', { name: 'Home' }),
		navigationLink: (name: string) =>
			page.getByRole('navigation').getByRole('link').filter({ hasText: name }),
	}),
}

const getWebUnderArmourPageLocators = (
	page: Page,
): UnderArmourPageLocators => ({
	homePage: UNDER_ARMOUR_LOCATORS.homePageLocators(page),
})

const getMobileUnderArmourPageLocators = (
	page: Page,
): UnderArmourPageLocators => ({
	homePage: UNDER_ARMOUR_LOCATORS.homePageLocators(page),
})

export const getUnderArmourPageLocators = (
	page: Page,
	platform: 'mobile' | 'web',
): UnderArmourPageLocators => {
	return commonHelpers.isMobile(platform)
		? getMobileUnderArmourPageLocators(page)
		: getWebUnderArmourPageLocators(page)
}
