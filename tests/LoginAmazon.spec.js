import {test , expect} from '@playwright/test'
test("Search for products on amazon" , async({page}) =>{

    await page.goto("https://www.amazon.in");
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='twotabsearchtextbox']").fill('iphone');
    await page.waitForTimeout(2000);

    await page.locator("//input[@type='submit']").click();
    await page.waitForTimeout(3000);
    
});