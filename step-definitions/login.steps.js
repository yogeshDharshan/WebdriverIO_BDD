import { Given, When, Then } from '@cucumber/cucumber';
import LoginPage from '../pageobjects/login.page.js';

Given('the user is on the login page', async () => {
    await LoginPage.open();
});

When('the user logs in with username {string} and password {string}', async (username, password) => {
    await LoginPage.login(username, password);
});

When('the user clicks the logout button', async () => {
    await LoginPage.logout();
});

Then('the secure area should be displayed', async () => {
    await expect(LoginPage.pageHeading).toHaveText('Secure Area');
});

Then('the secure area should not be displayed', async () => {
    await expect(LoginPage.pageHeading).not.toHaveText('Secure Area');
});

Then('an error message {string} should be displayed', async (message) => {
    await expect(await LoginPage.getFlashMessage()).toContain(message);
});

Then('the login page should be displayed', async () => {
    await expect(LoginPage.pageHeading).toHaveText('Login Page');
    await expect(LoginPage.usernameInput).toBeDisplayed();
});
