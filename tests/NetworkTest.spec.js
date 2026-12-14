const{expect, request} = require('@playwright/test');
const { customtest } = require('../utils/fixtures');
const fakePayloadOrders = {data:[], message: "No Orders"}

customtest('Network Response Intercept', async({authenticatedPage})=>
{
//Browser send request --> API gives response --> Response renders on browser
//To test if screen is showing correct message if no orders are present on orders page

    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{

            const response = await route.fetch();
            await route.fulfill({response, json : fakePayloadOrders});

        }

    );

    await authenticatedPage.locator("button[routerlink*=myorders]").click();

    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await authenticatedPage.locator(".mt-4").textContent());



})

