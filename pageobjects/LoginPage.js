class LoginPage {

    constructor(page)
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
        async validlogin(username, password)
    {   
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await this.page.waitForLoadState('networkidle');

    }
}

module.exports = {LoginPage};