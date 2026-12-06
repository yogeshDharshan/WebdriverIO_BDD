import { Given, When, Then } from '@cucumber/cucumber';
import AlertsPage from '../pageobjects/alerts.page.js';

Given('the user is on the javascript alerts page', async () => {
    await AlertsPage.open();
});

When('the user triggers the {string} dialog', async (type) => {
    await AlertsPage.triggerAlert(type);
});

When('the user accepts the dialog', async () => {
    await handleDialog(() => browser.acceptAlert());
});

When('the user dismisses the dialog', async () => {
    await handleDialog(() => browser.dismissAlert());
});

When('the user enters {string} into the dialog and accepts it', async (text) => {
    await handleDialog(() => browser.sendAlertText(text));
    try {
        await browser.acceptAlert();
    } catch {
        // sendAlertText sometimes submits the prompt itself, leaving nothing to accept
    }
});

/**
 * The dialog can take a moment to open, and browser.isAlertOpen() closes it,
 * so retry the command itself until the dialog is there to handle.
 */
async function handleDialog(action) {
    await browser.waitUntil(async () => {
        try {
            await action();
            return true;
        } catch {
            return false;
        }
    }, { timeout: 5000, timeoutMsg: 'Expected a dialog to be open' });
}

Then('the result message should be {string}', async (message) => {
    await expect(AlertsPage.result).toHaveText(message);
});
