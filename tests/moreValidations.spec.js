import {test, expect } from "@playwright/test"

//test.describe.configure({mode:'parallel'}); //To run all tests parallely

test('Popup validations', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("http://google.com");
    // await page.goBack();  //It will go back to previous url
    // await page.goForward(); //It will reopen the first url

    //Check if "hide/show" field is visible

    await expect(page.locator("#displayed-text")).toBeVisible();
    //click on hide button & check if the field is invisible

    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

// To handle alerts (dialog box) we have to write below line
    page.on('dialog', dialog=> dialog.accept());  //if we want to cancel the write dismiss()
    await page.locator("#confirmbtn").click();

    //To mouse over on any webelement just call hover 
    await page.locator("#mousehover").hover();

    //Handle frames
    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']: visible").click();

    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
})

test('Screenshots & Visual comparison', async({page})=>{

     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //Check if "hide/show" field is visible

    await expect(page.locator("#displayed-text")).toBeVisible();
    //click on hide button & check if the field is invisible

    //To take screenshot of specific web element or field value
    await page.locator("#displayed-text").screenshot({path:'webelement.png'});

    await page.locator("#hide-textbox").click();
    //To take screenshot of whole page 
    await page.screenshot({path: 'screenshot.png'});

    
    await expect(page.locator("#displayed-text")).toBeHidden();
})

test('Visual testing', async({page})=>{
    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('old googleImg.png');
})