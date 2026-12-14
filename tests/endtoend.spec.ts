import {test, expect} from "@playwright/test"
test("endtoend", async ({ page }) => {
await page.goto("https://demo.automationtesting.in/Register.html");
await page.getByRole('textbox', { name: 'First Name' }).fill("Iswarya");
await page.getByRole('textbox', { name: 'Last Name' }).fill("Nagarajan");
await page.locator('textarea').fill("123 Main Street, Anytown, USA");
await page.locator('input[type="email"]').fill("iswarya.nagarajan@example.com");
await page.locator('input[type="tel"]').fill("745454545");
await page.getByRole('radio', { name: 'FeMale' }).click();
await page.locator('#checkbox1').check();
await page.locator('#msdd').click();
await page.locator('a.ui-corner-all').filter({ hasText: 'English' }) .click()
await expect(page.locator('#msdd')) .toContainText('English');
await page.locator('#Skills').selectOption("Android")

});