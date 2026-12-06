class AlertsPage {
    async open() {
        await browser.url('/javascript_alerts');
    }

    async triggerAlert(type) {
        const selectors = {
            alert: 'button[onclick="jsAlert()"]',
            confirm: 'button[onclick="jsConfirm()"]',
            prompt: 'button[onclick="jsPrompt()"]'
        };
        await $(selectors[type]).click();
    }

    async getResultText() {
        return $('#result').getText();
    }
}

export default new AlertsPage();
