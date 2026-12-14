import { test, expect } from '@playwright/test';

//test browser with these 5 testcases --> json, cart, order, orderdetails, orderhistory
let webContext;

test.beforeAll(async({browser})=> {

    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("meghapol@gmail.com");
    await page.locator("#userPassword").fill("Megha@123");
    await page.locator("[type='submit']").click();
    await page.waitForLoadState('networkidle');

    await context.storageState({path: 'state.json'});

    //To inject all the token, storage details into new browser use below code
    //Here we are creating new context & passign all existing details there 
    webContext = await browser.newContext({storageState: 'state.json'});


})

//we are creating new page for context inside test so no need to add page fixture in async()
test('Client App', async()=>
{
    
    const productName = "ZARA COAT 3";
    const email = "meghapol@gmail.com"
    
    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client");

    const products = page.locator(".card-body");
    await page.locator(".card-body b").first().waitFor();
    //If above line does not work then we can use 'waitfor' which applicable for single element. In this we have
    //to wait until first/last element is loaded
   // await page.locator(".card-body b").last().waitFor();
    const allTitles = await page.locator(".card-body b").allTextContents();
    console.log(allTitles);

    //Add the product to cart & checkout
    const count = await products.count();

    for(let i=0; i<count; ++i)
    {
        if(await products.nth(i).locator("b").textContent()== productName)
        {
            await products.nth(i).locator("text = Add To Cart").click();
            break;
        }
     }

     //Above steps can be acheived by using 1 line
     //await products.filter({ hasText: productName }).locator("text=Add To Cart").click();

     //Check if added item is showing under cart
     //click on cart button
     await page.locator("[routerlink*='cart']").click();
     //we have to wait until the page get load or first element get visible
     await page.locator("div li").first().waitFor();
     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
     expect(bool).toBeTruthy();

     await page.locator("text=Checkout").click();
     //Pass value in country feild & store dropdown option in 1 variable

     //Here, a delay of 100 milliseconds is introduced between each key press.
    //That means it enters  i → (delay 150 ms) → enters n → (delay 150 ms) → enters d
    //By doing this, you give the application enough time to respond with the relevant options.
    //pressSequentially is used to enter the text slowly into the field

     await page.locator("[placeholder*='Country']").pressSequentially("Ind", {delay:100});
     const dropdown = await page.locator(".ta-results");
     await dropdown.waitFor();
     const optionCount = await dropdown.locator("button").count();

     for(let i=0; i<optionCount; ++i)
     {
        const optionlist = await dropdown.locator("button").nth(i).textContent();
        if(optionlist === ' India')  //we have to pass === if need to match the value with string
        {
           await dropdown.locator("button").nth(i).click();
           break; 
        }
     }

     await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
     await page.locator(".action__submit").click();

     await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
     const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
     console.log("order id is"+ orderId);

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
            await page.locator("tbody tr button").first().click();
            console.log("Order id present in the list");
            break;
         }
      }

      const summarypageId = await page.locator(".col-text").textContent();
      expect(orderId.includes(summarypageId)).toBeTruthy();
}
)

test('Test case2', async()=>{

   
    const productName = "ZARA COAT 3";
    const email = "meghapol@gmail.com"
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");
    await page.locator(".card-body b").first().waitFor();
    const allTitles = await page.locator(".card-body b").allTextContents();
    console.log(allTitles);

})