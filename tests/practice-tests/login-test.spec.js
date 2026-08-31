import {test, expect} from '@playwright/test'

test ('Login to EventHub WebApp', async ({page}) => {
 await page.goto('https://eventhub.rahulshettyacademy.com/login');
 await page.getByPlaceholder('you@email.com').fill('josefm@yahoo.com');
 await page.getByLabel('password').fill('Test@1234');
 await page.locator('#login-btn').click();
 await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
 await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();
 await expect(page.locator('span.tracking-tight')).toBeVisible();

});