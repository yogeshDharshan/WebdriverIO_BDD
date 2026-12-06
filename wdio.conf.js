import { rmSync } from 'node:fs';

export const config = {
    runner: 'local',

    // Feature files instead of spec files
    specs: ['./features/**/*.feature'],

    baseUrl: 'https://the-internet.herokuapp.com',

    // Run the feature files one after another, not in parallel
    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        // Keep JS dialogs open until a step handles them explicitly
        unhandledPromptBehavior: 'ignore'
    }],

    framework: 'cucumber',

    cucumberOpts: {
        import: ['./step-definitions/**/*.js'],
        timeout: 60000
    },

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: true
        }]
    ],

    // Clear old Allure results before a run so the report only shows this run
    onPrepare() {
        rmSync('allure-results', { recursive: true, force: true });
    },

    // Attach a screenshot to the Allure report whenever a step fails
    afterStep: async function (step, scenario, result) {
        if (!result.passed) {
            await browser.takeScreenshot();
        }
    }
};
