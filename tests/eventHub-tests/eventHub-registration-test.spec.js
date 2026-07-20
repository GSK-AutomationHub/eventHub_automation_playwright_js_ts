import {test, expect} from '@playwright/test'

test('Register new user to EventHub WebApp', async ({page}) =>{
 await page.goto('https://eventhub.rahulshettyacademy.com/register');
 await page.getByPlaceholder('you@email.com').fill('josefm@yahoo.com');
 await page.getByTestId('register-password').fill('Test@1234');
 await page.getByPlaceholder('Repeat your password').fill('Test@1234');
 await page.getByRole('button',{name:'Create Account'}).click();
 await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
 await expect(page).toHaveTitle('EventHub — Discover & Book Events');

})