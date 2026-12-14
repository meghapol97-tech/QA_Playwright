const { expect, request } = require('@playwright/test');

const {customtest} = require("../utils/fixtures.js");

customtest('Fixtures demo', async({authenticatedPage, createOrder, testDataforOrder})=>
{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*=myorders]").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataforOrder.productName);

})