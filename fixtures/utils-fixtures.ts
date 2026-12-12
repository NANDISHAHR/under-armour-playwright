import logger from '@utils/LoggerUtils'
import { test as base } from './test-data-fixtures'

export type Logger = typeof logger

export const test = base.extend<{ logger: Logger }>({
	logger: async ({}, use) => {
		await use(logger)
	},
})
