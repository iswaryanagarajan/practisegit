import {test, expect} from "@playwright/test"
test("Test3", async({page})=>
{
console.log("Third test");
await page.goto("https://www.google.com");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
})

test("Test4", async({page})=>
{
console.log("Fourth test");
await page.goto("https://www.google.com");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
})

test("Test5", async({page})=>
{
console.log("Fifth test");
await page.goto("https://www.google.com");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
}
)