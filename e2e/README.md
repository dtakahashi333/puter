# Playwright Integration

This document explains how Playwright is integrated into the **Puter** project for automated GUI testing. Currently, it only includes a **Login and Logout flow** as a showcase. Ideally, the test process should be fully automated using **GitHub Actions**.

At this time, Puter does not implement **a global test user** for automation purposes. Once **a global test user** is available, it can be stored securely in GitHub Secrets using `TEST_USERNAME` and `TEST_PASSWORD`, as referenced in `.github/playwright.yml`.

This guide first walks you through how to run Playwright tests locally. You'll need to create a `.env` file inside the `e2e/` directory and define the test credentials there.

## Changes Introduced

This update adds the following files and directories:

```sh
puter/
├── .github/
│   └── playwright.yml         # Defines the GitHub Actions workflow
├── e2e/
│   ├── authentication.spec.js # Defines Login and Logout flow
│   ├── helpers.js             # Shared test utilities (e.g., login)
│   └── README.md              # This documentation
│
└── playwright.config.js       # Playwright test configuration
```

It also modifies the following existing files:

- **.gitignore**: Added Playwright-related files and directories to be ignored.
- **package-lock.json**: Added `@playwright/test` and `@types/node` to **devDependencies**.
- **package.json**: Added `@playwright/test` and `@types/node` to **devDependencies**.

## Running GUI Tests Locally

### 1. Create a `.env` file in the `e2e/` directory

Add your login credentials in the `.env` file:

```ini
TEST_USERNAME=<your-username>
TEST_PASSWORD=<your-password>
```

### 2. (Optional) Modify `playwright.config.js`

If you want to disable specific browsers (e.g., Firefox), comment out the relevant sections under the `projects` array:

```js
projects: [
  // {
  //   name: 'firefox',
  //   use: { ...devices['Desktop Firefox'] },
  // },
];
```

### 3. Install dependencies

Run the following command to install Playwright and related packages:

```sh
npm install
```

### 4. Run the Playwright tests

Use one of the following commands to run the tests:

```sh
npx playwright test --headed   # Runs with browser UI (useful for debugging)
# or
npx playwright test            # Runs in headless mode
```

## Running Tests via GitHub Actions

Once a global test account is available:

1. Go to the Puter GitHub repository.
2. Navigate to: `Settings > Secrets and variables > Actions`
3. Under the **Secrets** tab, add the following as **Repository secrets** by clicking the `New repository secret` button:

```ini
TEST_USERNAME=<test-username>
TEST_PASSWORD=<test-password>
```

These secrets will be accessed by the GitHub Actions workflow defined in `.github/playwright.yml` to authenticate the test user during automated runs.
