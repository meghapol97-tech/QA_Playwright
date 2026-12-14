 //const {test, expect}  = require('@playwright/test');
import { test, expect } from '@playwright/test';
import { text } from 'node:stream/consumers';

//pass incorrect username & validate the error message

 test('Browser Context Playwright test', async({browser})=>  //In this step we are calling browser
{
   // chrome - plugins/ cookies
     const Context = await browser.newContext(); //It creates a fresh, isolated browser session,
     const page = await Context.newPage();       //In this step we are opening new page/tab on window
    //Above line of code can be replace with below 1 line

    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title())
    await page.locator('#username').fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2")
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    //clear the wrong username field & pass correct value
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    console.log (await page.locator(".card-body a").first().textContent());
    console.log (await page.locator(".card-body a").nth(1).textContent());

    const cardTitles = page.locator(".card-body a");
    //To print all title names with above locator
    const allTitles = await cardTitles.allInnerTexts();
    console.log(allTitles);

});

test('Page Playwright test', async({page})=>
{
    await page.goto("https://google.com")
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

//Check how to select drop down options

test('UI controls', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");
    await dropdown.selectOption("consult");
    //await page.pause();

    //to select radio button
    await page.locator(".radiotextsty").nth(1).click();
    await page.locator("#okayBtn").click();
    await page.locator("#terms").click();
    //To check if checkbox is chekded or selected
    expect(await page.locator("#terms")).toBeChecked();
    //To uncheck the clear box we can use unchecked 
    await page.locator("#terms").uncheck();
    //To check if the checkbox is unchecked
    expect(await page.locator("#terms").isChecked()).toBeFalsy(); //we have to mention that it will return false result
    
    //Click on the link ''Free access''
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
})

test.only('child window handle', async({browser})=>
{
    const Context = await browser.newContext(); 
    const page = await Context.newPage();       
    const userName = page.locator('#username');

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/") 
    const documentLink = page.locator("[href*='documents-request']");

    //If we want to execute multiple steps parallely & asynchronasaly then we have to use promise.all
    //To click on link & open new page we have to use this method. It returns in array format

    //If 2 child window open after click on any link then we can define 2 page like shown below
    // const [newPage, newPage2]= await Promise.all([
    //newPage2.locator()
    const [newPage]= await Promise.all([

    Context.waitForEvent('page'), //listen for nay new page pending, rejected , fulffiled
    documentLink.click(),  ])      //new page is open  
    
    //Print the red colour line from new page
    const redtext = await newPage.locator(".red").textContent();
    console.log(redtext);

    //Grab the userid email from the red text & pass it to the username field of parent window
    const arrayText = redtext.split("@");
    const domainid = arrayText[1].split(" ")[0]
    console.log(domainid);
    await page.locator("#username").fill(domainid);
    console.log(await page.locator("#username").inputValue());

}
)