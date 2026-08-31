import {expect} from '@playwright/test'

export async function registerToEventHub (page, user, pass) {
 await page.goto('https://eventhub.rahulshettyacademy.com/register');
 await page.getByPlaceholder('you@email.com').fill(user);
 await page.getByTestId('register-password').fill(pass);
 await page.getByPlaceholder('Repeat your password').fill(pass);
 await page.getByRole('button',{name:'Create Account'}).click();
 await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
 await expect(page).toHaveTitle('EventHub — Discover & Book Events');
 await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();

}

export async function loginToEventHub (page, user, pass) {
 await page.goto('https://eventhub.rahulshettyacademy.com/login');
 await page.getByPlaceholder('you@email.com').fill(user);
 await page.getByLabel('password').fill(pass);
 await page.locator('#login-btn').click();
 await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
 await expect(page.getByRole('link',{name:'My Bookings'})).toBeVisible();
 await expect(page.locator('span.tracking-tight')).toBeVisible();

}

export async function createEvent (page) {
    await page.goto('https://eventhub.rahulshettyacademy.com/admin/events');
    await page.locator('#event-title-input').fill('Music Concert');
    await page.getByPlaceholder('Describe the event…').fill('Music Concert In Pune')
    await page.getByLabel('city').fill('Pune');
    await page.getByLabel('venue').fill('Hotel Blue Daimond');
    await page.getByLabel('Event Date & Time').fill('2026-09-15T10:00');
    await page.getByLabel('Price ($)').fill('100');
    await page.getByLabel('Total Seats').fill('300');    
    await page.getByPlaceholder('https://…').fill('https://images.pexels.com/photos/37937566/pexels-photo-37937566.jpeg');
    await page.getByRole('button',{name:'+ Add Event'}).click();
    await page.locator('div[aria-live=polite]').waitFor()
    
}