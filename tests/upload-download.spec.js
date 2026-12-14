const ExcelJS = require('exceljs');
const { test, expect } = require('@playwright/test');

async function writeExcelTest(searchText, replaceText,change, filepath) 
{
   
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filepath);
    const worksheet = workbook.getWorksheet('Sheet1');
    //we have to send this worksheet as an argument & call it in 
   //readExcel function as a parameter to refer same worksheet there
    const output = await readExcel(worksheet, searchText);
    
    //To update the value in excel--> Apple to Samsung
    //const cell = worksheet.getCell(3,2)
    const cell =worksheet.getCell(output.row, output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filepath);

}

async function readExcel(worksheet, searchText) 
{
     let output = {row:-1, column:-1};
    worksheet.eachRow((row, rowNumber)=>
    {
        row.eachCell((cell, colNumber)=>
        {

        //write code to find the row/column of 'apple' from excel file    
        //console.log(cell.value);
            if(cell.value=== searchText)
            {
                output.row= rowNumber;  // console.log(rowNumber);
                output.column= colNumber;   // console.log(colNumber);
                
            }
        })
    })

    return output;  
    }

//we have to call the function to execute the code
//writeExcelTest("Banana","Pineapple" ,"D:/Playwright/Excel data/download data.xlsx");

//update mango price to 350
//create object & set is as parameter to mention the column change is required by 2 


test('Upload download excel validation', async({page})=>
{   
   
    //download the excel update the price of mango. Upload the updated file & check if 
    //updated amount is showing on UI
    
    const textSearch = "Mango";
    const updateValue = '350';
    
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button',{name:'Download'}).click();
    const download = await downloadPromise;
    await download.saveAs("D:/Download/download.xlsx");

    await writeExcelTest(textSearch,updateValue, {rowChange:0, colChange:2} ,"D:/Download/download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("D:/Download/download.xlsx");

    // const mangoRow = page.getByRole('row').filter({ hasText: textSearch });
    // await expect(mangoRow).toContainText(updateValue);

    const textLocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({has:textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);


})