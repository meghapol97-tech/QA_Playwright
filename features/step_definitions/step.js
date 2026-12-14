const { Given, When, Then, setDefaultTimeout} = require("@cucumber/cucumber");
const {POManager} = require('../../pageobjects/POManager');
const {expect}  = require('@playwright/test');
const playwright  = require('@playwright/test');

setDefaultTimeout(60 * 1000);   // applies to every step

Given('a login to Ecommerce application with {string} and {string}',async function(username,password)
{
    
    const products = this.page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goToLoginPage();
    await loginPage.validlogin(username,password);
})

When('Add {string} to Cart', async function(productName)
{
    this.dashboardPage = this.poManager.getDashnodardPage(); 
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();   
})

Then('Verify {string} is displayed in the Cart', async function(productName) 
{
     const cartPage = this.poManager.getCartPage();
     await cartPage.VerifyProductIsDisplayed(productName);
     await cartPage.Checkout();

})

When('Enter valid details & Place the order', async function()
{
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
})

Then('Verify order is present in the OrderHistory', async function()
{
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});

//Scenario2 - login with invalid credentials

Given('a login to Ecommerce2 application with {string} and {string}',async function(username,password)
{
    const userName = this.page.locator('#username');
    const signIn = this.page.locator('#signInBtn');
    
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await this.page.title())
    await this.page.locator('#username').fill(username);
    await this.page.locator("[type='password']").fill(password);
    await this.page.locator('#signInBtn').click();

});

Then('Verify Error message is displayed', async function() 
{
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
    
})