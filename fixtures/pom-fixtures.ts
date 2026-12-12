import { test as base } from '@fixtures/platform'
import { homePageActions } from '@pages/actions/homePage.actions'
import { getUnderArmourPageLocators } from '@pages/locators/homePage.locators'

interface CommonLocatorsFixtures {
	homepageLocators: ReturnType<typeof getUnderArmourPageLocators>
}

interface CommonActionsFixtures {
	homepageActions: ReturnType<typeof homePageActions>
}

type POMFixtures = CommonLocatorsFixtures & CommonActionsFixtures

export const test = base.extend<POMFixtures>({
	homepageLocators: async ({ page, platform }, use) => {
		const homePageLocators = getUnderArmourPageLocators(page, platform)
		await use(homePageLocators)
	},
	homepageActions: async ({ page, platform }, use) => {
		const homepageActions = homePageActions(page, platform)
		await use(homepageActions)
	},
})
