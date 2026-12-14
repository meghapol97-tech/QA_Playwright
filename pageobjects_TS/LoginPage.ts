import{test, expect, Locator, Page} from '@playwright/test';


export class LoginPage 
{
    signInbutton: Locator;
    username: Locator;
    password: Locator;
    page:Page;

    constructor(page:Page)
    {
        //store all the locators in vaariable
        this.page = page
        this.signInbutton = page.locator("[value='Login']");
        this.username  = page.locator("#userEmail");
        this.password  = page.locator("#userPassword"); 

    }

    async goToLoginPage()
    {
       await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    //write a method for login details
        async validlogin(username:string, password:string)
    {   
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await this.page.waitForLoadState('networkidle');

    }
}

