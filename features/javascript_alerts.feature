Feature: JavaScript Alerts

  Background:
    Given the user is on the javascript alerts page

  Scenario: Accepting a simple alert
    When the user triggers the "alert" dialog
    And the user accepts the dialog
    Then the result message should be "You successfully clicked an alert"

  Scenario: Dismissing a confirm dialog
    When the user triggers the "confirm" dialog
    And the user dismisses the dialog
    Then the result message should be "You clicked: Cancel"

  Scenario: Entering text into a prompt dialog
    When the user triggers the "prompt" dialog
    And the user enters "WebdriverIO" into the dialog and accepts it
    Then the result message should be "You entered: WebdriverIO"
