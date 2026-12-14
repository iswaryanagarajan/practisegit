import {test, expect}  from "@playwright/test"
test("demo", async({page})=>{

await page.goto("https://www.saucedemo.com/");
await expect(page).toHaveTitle(/Swag Labs/);

})