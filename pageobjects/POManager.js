//It will cosolidate & keep the copy of all objects
const {DashboardPage} = require('./DashboardPage');
const {LoginPage} = require('./LoginPage');
const {CartPage} = require('./CartPage');
const {OrdersHistoryPage} = require('./OrdersHistoryPage');
const {OrdersReviewPage} = require('./OrdersReviewPage');


class POManager{

    constructor(page)
    {
        
        this.page = page;
        //add all the objects of pages here
         this.loginPage = new LoginPage(this.page); 
         this.dashboardPage = new DashboardPage(this.page);
         this.cartPage = new CartPage(this.page);
         this.ordersHistoryPage = new OrdersHistoryPage(this.page);
         this.ordersReviewPage = new OrdersReviewPage(this.page);
    }

//create methods to call these login & dashboard pages

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashnodardPage()
{
    return this.dashboardPage;
}

getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}

}

module.exports = {POManager};