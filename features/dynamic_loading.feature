Feature: Dynamic Loading

  Scenario: Element hidden on the page becomes visible after loading
    Given the user is on dynamic loading example 1
    When the user starts the loading process
    Then the finish text "Hello World!" should eventually be displayed

  Scenario: Element rendered after loading becomes visible
    Given the user is on dynamic loading example 2
    When the user starts the loading process
    Then the finish text "Hello World!" should eventually be displayed
