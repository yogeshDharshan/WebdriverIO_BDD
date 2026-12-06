class LoginPage {
    get usernameInput() { return $('#username'); }
    get passwordInput() { return $('#password'); }
    get submitButton() { return $('button[type="submit"]'); }
    get flashMessage() { return $('#flash'); }
    get logoutButton() { return $('a[href="/logout"]'); }
    get pageHeading() { return $('h2'); }

    async open() {
        await browser.url('/login');
    }

    async login(username, password) {
        // setValue fails on an empty string, so just clear the field instead
        await this.setField(this.usernameInput, username);
        await this.setField(this.passwordInput, password);
        await this.submitButton.click();
    }

    async setField(field, value) {
        if (value === undefined || value === '') {
            await field.clearValue();
        } else {
            await field.setValue(value);
        }
    }

    async logout() {
        await this.logoutButton.click();
    }

    async getFlashMessage() {
        await this.flashMessage.waitForDisplayed();
        // Strip the trailing "x" from the flash message's close button
        return (await this.flashMessage.getText()).replace(/\s*×\s*$/, '').trim();
    }
}

export default new LoginPage();
