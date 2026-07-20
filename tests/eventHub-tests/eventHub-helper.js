import {test, expect} from '@playwright/test'

export async function registerToEventHub ( page) {
 await page.goto('https://eventhub.rahulshettyacademy.com/register');
 await page.getByPlaceholder('you@email.com').fill('josefm@yahoo.com');
 await page.getByTestId('register-password').fill('Test@1234');
 await page.getByPlaceholder('Repeat your password').fill('Test@1234');
 await page.getByRole('button',{name:'Create Account'}).click();
 await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
 await expect(page).toHaveTitle('EventHub — Discover & Book Events');

}

export async function loginToEventHub (page) {
 await page.goto('https://eventhub.rahulshettyacademy.com/login');
 await page.getByPlaceholder('you@email.com').fill('josefm@yahoo.com');
 await page.getByLabel('password').fill('Test@1234');
 await page.locator('#login-btn').click();
 await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
 await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();
 await expect(page.locator('span.tracking-tight')).toBeVisible();

}

