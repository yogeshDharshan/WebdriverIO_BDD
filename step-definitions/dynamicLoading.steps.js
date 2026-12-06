import { Given, When, Then } from '@cucumber/cucumber';
import DynamicLoadingPage from '../pageobjects/dynamicLoading.page.js';

Given('the user is on dynamic loading example {int}', async (example) => {
    await DynamicLoadingPage.open(example);
});

When('the user starts the loading process', async () => {
    await DynamicLoadingPage.start();
});

Then('the finish text {string} should eventually be displayed', async (text) => {
    await DynamicLoadingPage.waitForLoadingToFinish();
    await expect(await DynamicLoadingPage.getFinishText()).toEqual(text);
});
