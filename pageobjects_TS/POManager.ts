//It will cosolidate & keep the copy of all objects
import { LoginPage } from "./LoginPage";
import {DashboardPage} from "./DashboardPage";
import {CartPage} from "./CartPage";
import {OrdersHistoryPage} from "./OrdersHistoryPage";
import {OrdersReviewPage} from "./OrdersReviewPage";
import { Page } from "@playwright/test";

export class POManager
{   
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage : CartPage;
    ordersHistoryPage: OrdersHistoryPage;
    ordersReviewPage: OrdersReviewPage;
    page: Page;

    constructor(page:Page)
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

