import {test, expect} from '@playwright/test'

test('Playwright special locators', async({page})=>{

    page.goto("https://rahulshettyacademy.com/angularpractice/");
    //select checkbox, radiobutton,drop down option by using special locators

    //if lable tagname is present then we can use below locator
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check(); //we can also use check() instead oc click()
    await page.getByLabel("Gender").selectOption("Female");
    await expect (page.getByLabel("Gender")).toHaveValue("Female");

    //If placeholder attribute is present then we can use below locator
    await page.getByPlaceholder("Password").fill("Pass@123");   

    //If any button are present on page then we can use 'getByRole'
    await page.getByRole("button", {name:'submit'}).click();

    //If any text is present on page then we can check it by using getByText
    //check if success message is visible
   // await page.getByText(" Success! The Form has been submitted successfully!.").isVisible();

   //if particular step takes more time to display msg then we can add timeout for that step 
    await expect(page.getByText(" Success! The Form has been submitted successfully!."))
    .toBeVisible({timeout: 7000});

    //click on shop link
    await page.getByRole("link", {name: 'Shop'}).click();
    //Select samsung & add to cart
    await page.locator("app-card").filter({hasText: 'Samsung Note 8'}).getByRole("button").click();


});

test('Playwright test level timeout', async()=>{

   //Customize timeout applicable for all steps unser this test
    const slowExpect = expect.configure({timeout:8000});
    
    page.goto("https://rahulshettyacademy.com/angularpractice/");
    //select checkbox, radiobutton,drop down option by using special locators

    //if lable tagname is present then we can use below locator
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check(); //we can also use check() instead oc click()
    await page.getByLabel("Gender").selectOption("Female");
    await slowExpect(page.getByLabel("Gender")).toHaveValue("Female");

    //If placeholder attribute is present then we can use below locator
    await page.getByPlaceholder("Password").fill("Pass@123");   

    //If any button are present on page then we can use 'getByRole'
    await page.getByRole("button", {name:'submit'}).click();

   //if particular step takes more time to display msg then we can add timeout for that step 
    await slowExpect(page.getByText(" Success! The Form has been submitted successfully!."))
    .toBeVisible();

})