# Under Armour Automation

End-to-end UI tests for the Under Armour India storefront, built with Playwright Test and TypeScript.

## Requirements

- Node.js 22
- npm

## Setup

Install dependencies and the browsers used by the configured projects:

```bash
npm ci
npx playwright install
```

## Run tests

Run the full suite:

```bash
npx playwright test
```

Run a specific test file or browser project:

```bash
npx playwright test tests/home-page.spec.ts
npx playwright test --project=chromium
```

Run with a visible browser:

```bash
npx playwright test --headed
```

The configured browser projects are Chromium, Firefox, and WebKit.

## Environments

Set `NODE_ENV` to choose the storefront:

| `NODE_ENV` | Base URL                           |
| ---------- | ---------------------------------- |
| `dev`      | `https://www.dev.underarmour.in/`  |
| `test`     | `https://www.test.underarmour.in/` |
| `prod`     | `https://www.underarmour.in/`      |

Set `NODE_ENV` explicitly in CI. If it is unset or unrecognized, the config selects the production URL and also attempts to load a client certificate from a local path. For example:

```bash
NODE_ENV=prod npx playwright test
```

The `.env` loading code in `playwright.config.ts` is currently commented out, so set environment variables in the shell or CI environment.

Other supported environment variables:

| Variable         | Purpose                             | Default          |
| ---------------- | ----------------------------------- | ---------------- |
| `TEST_TIMEOUT`   | Test timeout in milliseconds        | `180000`         |
| `EXPECT_TIMEOUT` | Assertion timeout in milliseconds   | `25000`          |
| `HEADLESS`       | Set to `false` to show the browser  | `true`           |
| `TEST_PROJECT`   | Suffix for the custom log directory | `general`        |
| `TIMEZONE`       | Time zone used in log timestamps    | System time zone |

## Reports and artifacts

Playwright reports, browser artifacts, and Allure results are configured under `test-results/`:

- `test-results/html-report/` — built-in Playwright HTML report. Open it with:
  ```bash
  npx playwright show-report test-results/html-report
  ```
- `test-results/playwright-html/` — additional HTML report from the `playwright-html` package. This package is deprecated.
- `test-results/allure-results/` — raw Allure results. Generating an Allure HTML report requires the separate Allure CLI:
  ```bash
  allure generate test-results/allure-results --clean -o test-results/allure-report
  ```
- `test-results/artifacts/` — test output such as screenshots, videos, and traces.

The custom logger currently writes to `logs/<TEST_PROJECT>-logs/` (for example, `logs/general-logs/`).

## Project layout

```text
fixtures/       Shared Playwright fixtures
pages/actions/  Page actions
pages/locators/ Page locators and their types
test-data/      Test data
tests/          Playwright test specs
utils/          Helpers and logging
```

## Code quality

```bash
npm run lint
npm run lint:fix
npm run prettier:check
npm run prettier
```

`lint:fix` and `prettier` modify files.

## Continuous integration

GitHub Actions runs lint and formatting checks, and runs the Playwright suite on pull requests and pushes to the configured branches. The test workflow uploads the `test-results/` directory as an artifact.
