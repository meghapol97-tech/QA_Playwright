const base = require ('@playwright/test')

const loginPayload = {userEmail: "meghapol@gmail.com", userPassword: "Megha@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};

exports.customtest = base.test.extend(
    {
    authenticatedPage : async({browser}, use)=>    //name of fixture is --> authenticatedPage
    {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("meghapol@gmail.com");
    await page.locator("#userPassword").fill("Megha@123");
    await page.locator("[type='submit']").click();
    await page.waitForLoadState('networkidle');
    await use(page);  //this page data will get carried to authenticatedPage

    },

    createOrder : async({}, use)=>
    {
            //Login API
            const apiContext = await base.request.newContext();  
            const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data:loginPayload
                })
        
                const loginResponseJson = await loginResponse.json();
                const token = loginResponseJson.token;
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
                   const orderId = orderResponseJson.orders[0];
                   await use({token,orderId});  //we can retun multiple values & pass it to createOrder fixture

                   //tear down
                   //close connection
                  // await context.close();
        


    },


    testDataforOrder : {

        productName : 'ADIDAS ORIGINAL',
        userEmail : 'meghapol@gmail.com',
        userPassword : 'Pass@123'

    }

    }
)