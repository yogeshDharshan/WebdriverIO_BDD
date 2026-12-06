class DynamicLoadingPage {
    get startButton() { return $('#start button'); }
    get loadingIndicator() { return $('#loading'); }
    get finishText() { return $('#finish'); }

    async open(example) {
        await browser.url(`/dynamic_loading/${example}`);
    }

    async start() {
        await this.startButton.click();
    }

    async waitForLoadingToFinish() {
        await this.loadingIndicator.waitForDisplayed({ reverse: true, timeout: 15000 });
        await this.finishText.waitForDisplayed({ timeout: 15000 });
    }

    async getFinishText() {
        return this.finishText.getText();
    }
}

export default new DynamicLoadingPage();
