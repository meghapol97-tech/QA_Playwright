import { test, expect, request } from '@playwright/test';

const loginPayload = {userEmail: "meghapol@gmail.com", userPassword: "Megha@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let token;
let orderId;

test.beforeAll(async()=>{

    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayload
        })

        expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        token = loginResponseJson.token;
        //loginResponse.body();
        console.log(token);

        //Call 'Create Order API'

        const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
           {
                data: orderPayload,
                headers:{
                    'Authorization': token,
                    'Content-Type' : 'application/json'
                },
           })

           const orderResponseJson = await orderResponse.json();
           console.log(orderResponseJson);
           orderId = orderResponseJson.orders[0];

})

///Verify if order created is showing in history page
// Precondition - create order

test('@API Place the order', async({page})=>
{
    await page.addInitScript(value=>{

        window.localStorage.setItem('token', value);
    }, token);
    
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

     const orderidcount = await page.locator("tbody tr th").count();

     for(let j=0; j<orderidcount; ++j)
     {
         const orderidList = await page.locator("tbody tr th").nth(j).textContent();
         if(orderId.includes(orderidList))
         {
            //click on view option
           // await page.locator("tbody tr button").nth(j).click();
            await page.locator("tbody tr").nth(j).locator("button").first().click();
            console.log("Order id present in the list");
            break;
         }
      }

      const summarypageId = await page.locator(".col-text").textContent();
     // await page.pause();
      expect(orderId.includes(summarypageId)).toBeTruthy();
}
)