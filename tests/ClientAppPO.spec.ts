import{test, expect, Locator, Page} from '@playwright/test';
import{customTest} from '../utils_ts/clientDatafix';
import{POManager} from '../pageobjects_TS/POManager';
import dataset from '../utils/placeholderClientData.json';

//To convert the json file into javascript object we have to parse it but first convert it 
//into string format
//const dataset = JSON.parse(JSON.stringify(require("../utils/placeholderClientData.json")));

for( const data of dataset)
{

//to run code with 2 different user id's
//we cannot run multiple tests with same name. So we have to pass one parameter in test name   
test(`@Webs Client App Login for ${data.productName}`, async({page})=>
{
   
   const poManager= new POManager(page);
   // const loginPage = new LoginPage(page); //created class object of LoginPage class
    
   //call method to open login page
   const loginPage = poManager.getLoginPage();
   await loginPage.goToLoginPage();
   await loginPage.validlogin(data.username, data.password);
 
   const dashboardPage = poManager.getDashnodardPage(); 
   await dashboardPage.searchProductAddCart(data.productName);
   await dashboardPage.navigateToCart();   
   
    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");

    let orderId:any;
    orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);

    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

}
)

} //close for loop

//we are calling fixture data created for this test. JSON parsing not required for this step
customTest('clien App', async({page, testDataForOrder})=>
{

   const poManager= new POManager(page);
   const products = page.locator(".card-body");
    
    //call method to open login page
   const loginPage = poManager.getLoginPage();
   await loginPage.goToLoginPage();
   await loginPage.validlogin(testDataForOrder.username, testDataForOrder.password);
 
   const dashboardPage = poManager.getDashnodardPage(); 
   await dashboardPage.searchProductAddCart(testDataForOrder.productName);
   await dashboardPage.navigateToCart();   
   
    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

})