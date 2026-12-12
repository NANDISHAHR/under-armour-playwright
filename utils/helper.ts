import { Platform } from '../fixtures/platform'

export const commonHelpers = {
	isMobile: (platform: Platform): boolean => {
		return platform === 'mobile'
	},
	isWeb: (platform: Platform): boolean => {
		return platform === 'web'
	},
}
