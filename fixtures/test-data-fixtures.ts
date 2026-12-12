import { test as base } from '@fixtures/pom-fixtures'
import { UNDER_ARMOUR_HOME_PAGE } from '@test-data/under-armour.json'

type TestDataFixtures = {
	underArmourHomeData: typeof UNDER_ARMOUR_HOME_PAGE
}

export const test = base.extend<TestDataFixtures>({
	underArmourHomeData: async ({ page }, use) => {
		await use(UNDER_ARMOUR_HOME_PAGE)
	},
})
