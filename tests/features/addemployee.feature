Feature: Verify Add Emploeyee functionality

    Background: Navigate to Add Employee

        Given User Launch Application
        When  User enter username "Admin" and password "admin123"
        And User clicks on login Button
        Then User should be navigated to dashboard Page
        When User clicks on PIM Menu
        And User clicks on Add Employee

    @focus
    Scenario Outline: Verify Add Employee with mandatory details
        And User Enter firstname "<firstname>" and lastname "<lastname>"
        And User clicks on Save Button
        Then User should be navigated to employee personal details page

        Examples:
            | firstname | lastname |
            | Netra     | L        |
            | Rajendra  | D        |
            | Anitha    | E        |

    Scenario: Verify error Messages for mandatory fields
        And User clicks on Save Button
        Then User should see error Message for firstname and lastname fields