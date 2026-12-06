class CheckboxesPage {
    get checkboxes() { return $$('#checkboxes input[type="checkbox"]'); }

    async open() {
        await browser.url('/checkboxes');
    }

    async getCheckbox(index) {
        return (await this.checkboxes)[index - 1];
    }

    async toggle(index) {
        await (await this.getCheckbox(index)).click();
    }

    async isChecked(index) {
        return (await this.getCheckbox(index)).isSelected();
    }
}

export default new CheckboxesPage();
