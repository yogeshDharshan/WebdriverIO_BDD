class DynamicLoadingPage {
    async open(example) {
        await browser.url(`/dynamic_loading/${example}`);
    }

    async start() {
        await $('#start button').click();
    }

    async waitForLoadingToFinish() {
        await $('#loading').waitForDisplayed({ reverse: true, timeout: 15000 });
        await $('#finish').waitForDisplayed({ timeout: 15000 });
    }

    async getFinishText() {
        return $('#finish').getText();
    }
}

export default new DynamicLoadingPage();
