import { test, expect, request } from '@playwright/test';
const {customtest} = require("../utils/fixtures.js");

const loginPayload = {userEmail: "meghapol@gmail.com", userPassword: "Megha@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let token;
let orderId;

///Verify if order created is showing in history page
// Precondition - create order

customtest('@API Place the order', async({page, createOrder})=>
{
    await page.addInitScript(value=>{

        window.localStorage.setItem('token', value);
    }, createOrder.token);
    
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";
    const email = "meghapol@gmail.com"
    
    await page.goto("https://rahulshettyacademy.com/client/");
   
     //check if this order is is present in the list of last page

     await page.locator("button[routerlink*=myorders]").click();
   // page.locator("button[routerlink*=myorders]").nth(0).click();
   // we have to wait util all the list get load on the page our next line of code is 
   // checking count which does not have auto wait facility
     await page.locator("tbody").waitFor();
     const rows = await page.locator("tbody tr");

    await page.locator("tbody tr").filter({hasText: createOrder.orderId})
    .getByRole("button", {name: "View"}).click();

     const summarypageId = await page.locator(".col-text").textContent();
     // await page.pause();
      expect(createOrder.orderId.includes(summarypageId)).toBeTruthy();
}
)