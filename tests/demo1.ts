//export {};
import { expect , type Locator, type Page } from "@playwright/test";

let message1 : string = 'Hello';
message1 ='bye';
console.log(message1);

let age1 : number = 20;
console.log(age1);

let isActive : boolean = true;

let numbersArry : number[] = [1,2,3,4];

// if we pass data type = 'any' then we can assign any value to that variable
let data : any = 'Can assign any value';
data = 25; 

//To write funstion we have to declare data type to it's variable & also have to  
//mention the data it will return 

function add(a:number, b:number):number
{
    return a+b;
}

add(3,2)

//How to write objects 

let user : {name: string, age: number, location: string} = {name: "Megha", age:29, location:"Mumbai"};

//To write class in TS

class CartPage{

    page:Page;
    cartProducts:Locator;
    productsText:Locator;
    cart:Locator;
    orders:Locator;
    checkout:Locator;
   
    constructor(page:Page)
    {
        this.page= page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart =  page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");

    }
}