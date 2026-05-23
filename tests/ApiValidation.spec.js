const { test, expect, request } = require('@playwright/test');
const {ApiUtils} = require('./utils/ApiUtils');
// const loginPayLoad = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
// const orderPayLoad = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
 
test.beforeAll( async()=>
{
    //Login API
    const apiContext = await request.newContext();
    const ApiUtils = new ApiUtils(apiContext,loginPayLoad);

    //Order API
    
})

test.beforeEach( ()=>
{
    
})
 
 
test('@Webst Client App login', async ({ page }) => {
    
    const ApiUtils = new ApiUtils(apiContext, loginPayLoad);
    const orderId = createOrder(orderPayLoad);

    await page.addInitScript(value => 
    {
        window.localStorage.setItem('token' , value);
    }, token );


   await page.goto("https://rahulshettyacademy.com/client");
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});