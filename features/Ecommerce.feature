Feature: Ecommerce validations

@Regression
Scenario: Placing the order
Given a login to Ecommerce application with "meghapol@gmail.com" and "Megha@123"
When Add 'ZARA COAT 3' to Cart
Then Verify 'ZARA COAT 3' is displayed in the Cart
When Enter valid details & Place the order
Then Verify order is present in the OrderHistory

@Validations
Scenario Outline: Placing the order
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then Verify Error message is displayed

Examples:
    | username            | password   | 
    | meghapol@gmail.com  | Megha@123  | 
    | neha12@dummy.com    | pas344     |
    