import fs from 'fs'
import path from 'path'

const currentDir = __dirname
const testProject = process.env.TEST_PROJECT || 'general'
const projectRoot = path.resolve(currentDir, '..')
const loggingDir = path.join(projectRoot, 'logs', `${testProject}-logs`)

if (!fs.existsSync(loggingDir)) {
	fs.mkdirSync(loggingDir, { recursive: true })
}

const timeZone =
	process.env.TIMEZONE || Intl.DateTimeFormat().resolvedOptions().timeZone

const getFormattedTimeStamp = (): string => {
	return new Date().toLocaleString('en-US', {
		timeZone: timeZone,
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hour12: false,
	})
}

const createFileLogger = (filename: string, level: 'info' | 'error') => {
	const filePath = path.join(loggingDir, filename)

	return (message: string) => {
		const timestamp = getFormattedTimeStamp()
		const logEntry = `${timestamp} [${level.toUpperCase()}]: ${message}\n`
		fs.appendFileSync(filePath, logEntry)
	}
}

const infoFileLogger = createFileLogger('test_run.log', 'info')
const errorFileLogger = createFileLogger('test_error.log', 'error')

const logger = {
	info: (message: string, ...args: unknown[]) => {
		console.info(`[INFO] ${getFormattedTimeStamp()}: ${message}`, ...args)
		infoFileLogger(message)
	},
	error: (message: string, ...args: unknown[]) => {
		console.error(`[ERROR] ${getFormattedTimeStamp()}: ${message}`, ...args)
		errorFileLogger(message)
	},
	warn: (message: string, ...args: unknown[]) => {
		console.warn(`[WARN] ${getFormattedTimeStamp()}: ${message}`, ...args)
		infoFileLogger(message)
	},
	debug: (message: string, ...args: unknown[]) => {
		console.debug(`[DEBUG] ${getFormattedTimeStamp()}: ${message}`, ...args)
		infoFileLogger(message)
	},
}

export default logger
