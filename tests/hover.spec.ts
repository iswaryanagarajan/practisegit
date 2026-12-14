import {test,expect} from "@playwright/test"
// test("hover", async({page})=>
// {
//     await page.goto("https://demoqa.com/tool-tips?utm_source=chatgpt.com");
//     await page.getByRole('button', { name: 'Hover me to see' }).hover();
// })

test("drag and drop", async({page})=>
{
    await page.goto("https://demoqa.com/droppable");
    await page.getByRole('tabpanel', { name: 'Simple' }).getByText('Drag Me').hover();
    await page.mouse.down();
    await page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable').hover();
    await page.mouse.up();
    await expect(page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable')).toHaveText("Dropped!");
});