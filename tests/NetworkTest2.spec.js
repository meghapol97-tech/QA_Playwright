import { test, expect } from '@playwright/test';

test('Security test request intercept', async({page})=>
{
//login & reach order page
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("meghapol@gmail.com");
    await page.locator("#userPassword").fill("Megha@123");
    await page.locator("[type='submit']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator("button[routerlink*=myorders]").click();

//Browser send request--> {modify the request - orderid}--> API gives response -->Response 
// renders on browser
//here we are sending order id of different user by using continue
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=> route.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b110f19f1e24e33a3dcae2c"})

    )

//after click on view button from orders page check if you are getting expected msg
    await page.locator("button:has-text('View')").first().click();
    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();

})