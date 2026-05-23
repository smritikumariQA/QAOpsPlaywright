const {test , expect} = require('@playwright/test');



test('Calendar validations' , async({page})=> 
{

    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber,date,year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    


})