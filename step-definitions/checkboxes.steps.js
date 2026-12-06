import { Given, When, Then } from '@cucumber/cucumber';
import CheckboxesPage from '../pageobjects/checkboxes.page.js';

Given('the user is on the checkboxes page', async () => {
    await CheckboxesPage.open();
});

When('the user toggles checkbox {int}', async (index) => {
    await CheckboxesPage.toggle(index);
});

Then('checkbox {int} should be checked', async (index) => {
    await expect(await CheckboxesPage.getCheckbox(index)).toBeSelected();
});

Then('checkbox {int} should be unchecked', async (index) => {
    await expect(await CheckboxesPage.getCheckbox(index)).not.toBeSelected();
});
