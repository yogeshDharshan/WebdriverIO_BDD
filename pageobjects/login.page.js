class LoginPage {
    async open() {
        await browser.url('/login');
    }

    async login(username, password) {
        // setValue fails on an empty string, so just clear the field instead
        await this.setField($('#username'), username);
        await this.setField($('#password'), password);
        await $('button[type="submit"]').click();
    }

    async setField(field, value) {
        if (value === undefined || value === '') {
            await field.clearValue();
        } else {
            await field.setValue(value);
        }
    }

    async logout() {
        await $('a[href="/logout"]').click();
    }

    async getFlashMessage() {
        await $('#flash').waitForDisplayed();
        // Strip the trailing "x" from the flash message's close button
        return (await $('#flash').getText()).replace(/\s*×\s*$/, '').trim();
    }
}

export default new LoginPage();
