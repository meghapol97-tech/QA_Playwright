Feature: Ecommerce validations

//login with invalid credentials
@Validations
Scenario Outline: Placing the order
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then Verify Error message is displayed

Examples:
    | username            | password   | 
    | meghapol@gmail.com  | Megha@123  | 
    | neha12@dummy.com    | pas344     |