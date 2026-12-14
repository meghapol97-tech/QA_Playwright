const base = require('@playwright/test');

exports.customtest = base.test.extend(
{
    testDataForOrder : 
    {

    username : "meghapol@gmail.com",
    password : "Megha@123",
    productName : "ZARA COAT 3"

    }

}


)