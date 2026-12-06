class AlertsPage {
    get jsAlertButton() { return $('button[onclick="jsAlert()"]'); }
    get jsConfirmButton() { return $('button[onclick="jsConfirm()"]'); }
    get jsPromptButton() { return $('button[onclick="jsPrompt()"]'); }
    get result() { return $('#result'); }

    async open() {
        await browser.url('/javascript_alerts');
    }

    async triggerAlert(type) {
        const buttons = {
            alert: this.jsAlertButton,
            confirm: this.jsConfirmButton,
            prompt: this.jsPromptButton
        };
        await buttons[type].click();
    }

    async getResultText() {
        return this.result.getText();
    }
}

export default new AlertsPage();
