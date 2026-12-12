import type { Locator } from '@playwright/test'

export interface UnderArmourPageLocators {
	readonly homePage: UnderArmourHomePageLocators
}

export interface UnderArmourHomePageLocators {
	readonly underArmourLogo: Locator
	readonly navigationLink: (name: string) => Locator
}
