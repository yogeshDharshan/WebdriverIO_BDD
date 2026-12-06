Feature: Checkboxes

  Background:
    Given the user is on the checkboxes page

  Scenario: Default checkbox states
    Then checkbox 1 should be unchecked
    And checkbox 2 should be checked

  Scenario: Toggling both checkboxes flips their state
    When the user toggles checkbox 1
    And the user toggles checkbox 2
    Then checkbox 1 should be checked
    And checkbox 2 should be unchecked
