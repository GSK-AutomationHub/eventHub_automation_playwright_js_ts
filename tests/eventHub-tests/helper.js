
import {test, expect} from '@playwright/test';

export async function registerToApp(page, user, pass) {
    await page.goto('https://eventhub.rahulshettyacademy.com/register');
    const userName = page.getByPlaceholder('you@email.com');
    const password = page.getByTestId('register-password');
    const confirmPassword = page.getByPlaceholder('Repeat your password');
    const createAccountBtn = page.getByRole('button',{name:'Create Account'});
    await userName.fill(user);
    await password.fill(pass);
    await confirmPassword.fill(pass)
    await createAccountBtn.click();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/')
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
    await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();
}


export async function loginToApp (page, user, pass) {
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    const userName = page.getByLabel('email');
    const password = page.getByLabel('password');
    const signInBtn = page.getByRole('button', {name:"Sign In"});
    await userName.fill(user);
    await password.fill(pass)
    await signInBtn.click();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/')
    await expect(page.getByRole('button',{name:'My Bookings'})).toBeVisible();
    await expect(page.getByTestId('user-email-display')).toContainText(user)
    await expect(page.getByTestId('logout-btn')).toBeVisible()
}

export async function logoutFromApp (page) {
    const logOutBtn =  page.getByTestId('logout-btn');
    await logOutBtn.click()
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');

}


export async function createEvent(page, eventInfoObject) {
    await page.goto('https://eventhub.rahulshettyacademy.com/admin/events');
    const title = page.getByLabel('Title');
    const description = page.getByPlaceholder('Describe the event…');
    const categoryDropdown = page.locator('#category');
    const city = page.getByLabel('City');
    const venue = page.getByPlaceholder('Venue name & address');
    const eventDateTime = page.getByLabel('Event Date & Time');
    const eventPrice = page.getByLabel('Price ($)');
    const totalSeats = page.getByLabel('Total Seats');
    const eventImageUrl = page.getByPlaceholder('https://…');
    const addEventBtn = page.getByRole('button', {name:'+ Add Event'})

    await title.fill(eventInfoObject.title);
    await description.fill(eventInfoObject.description);
    await categoryDropdown.selectOption(eventInfoObject['category']);
    await city.fill(eventInfoObject.city);
    await venue.fill(eventInfoObject['venue']);
    await eventDateTime.fill(eventInfoObject['eventDateTime']);
    await eventPrice.fill(eventInfoObject.eventPrice);
    await totalSeats.fill(eventInfoObject.totalSeats);
    await eventImageUrl.fill(eventInfoObject['eventImageUrl']);
    await addEventBtn.click();

    await page.locator('.pointer-events-auto').waitFor()
    const toast = page.locator('.pointer-events-auto');
    expect(await toast.isVisible()).toBeTruthy();
    await expect(toast.locator('p')).toContainText('Event created!')
    const eventMenu = await page.getByTestId('nav-events');
    await eventMenu.click();
    await page.locator('#event-card').last().waitFor();
    const eventCards = await page.locator('#event-card');
    const newEventCard = eventCards.filter({has:page.locator('.p-4 h3',{hasText:eventInfoObject.title})})
    await expect(newEventCard).toBeVisible();
    
}

export async function deleteEvent(page, eventTitle) {
    await page.goto('https://eventhub.rahulshettyacademy.com/admin/events');
    await page.locator('.divide-y tr').last().waitFor();
    const eventRecords = page.locator('.divide-y tr');
    const desiredEvent = eventRecords.filter({hasText:eventTitle});
    await desiredEvent.locator("button:has-text('Delete')").click()
    await page.locator('div[role=dialog]').waitFor()
    const deleteEventDailog = page.locator('div[role=dialog]');
    await expect(deleteEventDailog).toBeVisible();
    await expect(deleteEventDailog).toContainText('Delete this event?')
    if (await deleteEventDailog.isVisible()) {
    await deleteEventDailog.getByTestId('confirm-dialog-yes').click();
    }
    await page.locator('div.pointer-events-auto').waitFor();
    const toast = page.locator('div.pointer-events-auto');
    expect(await toast.isVisible()).toBeTruthy();
    await expect(toast.locator('p')).toContainText('Event deleted')
    
}


export async function bookEvent(page, bookingInfoObject) {
    await page.goto('https://eventhub.rahulshettyacademy.com/events');
    await page.locator('#event-card').last().waitFor();
    const eventCards = page.locator('#event-card');
    const desiredEventCard = eventCards.filter({has:page.locator('.p-4 h3',{hasText:bookingInfoObject['eventTitle']})})
    let desiredEventSeatsAvailable = await desiredEventCard.filter({has:page.locator('.p-4 span.text-xs')}).innerText();
    desiredEventSeatsAvailable = parseInt(desiredEventSeatsAvailable, 10);
    await desiredEventCard.locator('#book-now-btn').click();
    await page.locator('div.bg-white').waitFor();
    await expect(page.locator('div.bg-white h2')).toContainText('Book Tickets');
    const tickets =  page.getByRole('button',{name:'+'})
    const fullName = page.getByLabel('Full Name');
    const email = page.getByPlaceholder('you@email.com');
    const phNumber = page.getByLabel('Phone Number');
    const confirmBookingBtn = page.getByRole('button',{name:'Confirm Booking'});

    if(bookingInfoObject.tickets > 1){
        for(let i=1; i <= bookingInfoObject.tickets-1; i++){
            tickets.click();
        }
    }
    await fullName.fill(bookingInfoObject['fullName']);
    await email.fill(bookingInfoObject['email']);
    await phNumber.fill(bookingInfoObject['phone']);
    confirmBookingBtn.click();

    await page.locator('.text-center.py-6').waitFor();
    await expect(page.locator('.text-center.py-6 h3')).toContainText('Booking Confirmed!');
    const bookingRef = page.locator('.booking-ref').innerText();
    
    const eventMenu = await page.getByTestId('nav-events');
    await eventMenu.click();
    await page.locator('#event-card').last().waitFor();
    let desiredEventSeatsLeft = await desiredEventCard.filter({has:page.locator('.p-4 span.text-xs')}).innerText();
    desiredEventSeatsLeft = parseInt(desiredEventSeatsLeft, 10);
    expect(await desiredEventSeatsAvailable - desiredEventSeatsLeft === bookingInfoObject.tickets)
    return bookingRef;

    // const viewMyBookingBtn = page.getByRole('button',{name:'View My Bookings'});
    // await expect(viewMyBookingBtn).toBeVisible();
    // await viewMyBookingBtn.click();
    // await page.getByTestId('booking-card').last().waitFor();
    // const bookingCards = page.getByTestId('booking-card');
    // const newBookingCard = bookingCards.filter({has:page.locator('span.booking-ref',{hasText:bookingRef})})
    // expect(await newBookingCard.isVisible).toBeTruthy();

    
}


export async function cancelBooking(page, bookingRef) {
    await page.goto('https://eventhub.rahulshettyacademy.com/admin/bookings');
    await page.locator('.divide-y').last().waitFor();
    const bookingRecords = page.locator('.divide-y tr');
    const desiredbookingRecords = bookingRecords.filter({has:page.locator('span',{hasText:bookingRef})})
    await desiredbookingRecords.locator("button:has-text('Cancel')").click();

    await page.locator('h2#modal-title').waitFor()
    const cancelBookingDailog = page.locator('div[role=dialog]');
    await expect(cancelBookingDailog).toBeVisible();
    await expect(cancelBookingDailog).toContainText('Cancel this booking?');
    if (await cancelBookingDailog.isVisible()) {
    await cancelBookingDailog.getByTestId('confirm-dialog-yes').click();
    }
    await page.locator('div.pointer-events-auto').waitFor();
    const toast = page.locator('div.pointer-events-auto');
    expect(await toast.isVisible()).toBeTruthy();
    await expect(toast.locator('p')).toContainText('Booking cancelled')
    
}


