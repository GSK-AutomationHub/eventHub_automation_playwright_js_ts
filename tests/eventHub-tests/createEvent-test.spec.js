import {test,expect} from '@playwright/test'

import { loginToEventHub } from './eventHub-helper.js'

test('Create New Booking',async ({page}) =>{

    await loginToEventHub(page);
    await page.goto('https://eventhub.rahulshettyacademy.com/admin/events');
    await page.locator('#event-title-input').fill('Test Conference');
    await page.getByPlaceholder('Describe the event…').fill('Sample description')
    await page.getByLabel('city').fill('Pune');
    await page.getByLabel('venue').fill('Hotel Pride Executive');
    await page.getByLabel('Event Date & Time').fill('2026-07-25T10:00');
    await page.getByLabel('Price ($)').fill('100');
    await page.getByLabel('Total Seats').fill('300');    
    await page.getByRole('button',{name:'+ Add Event'}).click();
    await page.locator('div[aria-live=polite]').waitFor()
    await expect(page.locator('div[aria-live=polite]').isVisible()).toBeTruthy()
      
})