const playwright  = require('@playwright/test');
const {POManager} = require('../../pageobjects/POManager');
const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber");

Before (async function()
{
    const browser = await playwright.chromium.launch({headless:false});
    const Context = await browser.newContext(); //It creates a fresh, isolated browser session,
    this.page = await Context.newPage();
        
    this.poManager= new POManager(this.page);
});

After (function()
{

});

BeforeStep(function()
{
//this hook will be execute before all steps in scenario
 
});

AfterStep(async function({result}) 
{
    if(result.status == Status.FAILED)
    {
        await this.page.screenshot({path:'screenshot1.png'});
    }
})