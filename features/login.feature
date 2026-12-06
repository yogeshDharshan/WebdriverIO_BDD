Feature: Login Functionality

  Scenario: Login with valid credentials
    Given the user is on the login page
    When the user logs in with username "tomsmith" and password "SuperSecretPassword!"
    Then the secure area should be displayed

  Scenario: Login with an invalid username
    Given the user is on the login page
    When the user logs in with username "wronguser" and password "SuperSecretPassword!"
    Then an error message "Your username is invalid!" should be displayed
    And the secure area should not be displayed

  Scenario: Login with an invalid password
    Given the user is on the login page
    When the user logs in with username "tomsmith" and password "wrongpassword"
    Then an error message "Your password is invalid!" should be displayed

  Scenario: Logout from the secure area
    Given the user is on the login page
    When the user logs in with username "tomsmith" and password "SuperSecretPassword!"
    And the user clicks the logout button
    Then the login page should be displayed
    And an error message "You logged out of the secure area!" should be displayed

  Scenario Outline: Login with empty credentials
    Given the user is on the login page
    When the user logs in with username "<username>" and password "<password>"
    Then an error message "<message>" should be displayed

    Examples:
      | username  | password             | message                  |
      |           | SuperSecretPassword! | Your username is invalid! |
      | tomsmith  |                      | Your password is invalid! |
      |           |                      | Your username is invalid! |
