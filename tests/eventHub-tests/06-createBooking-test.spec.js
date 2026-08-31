import {test, expect} from '@playwright/test';
import {loginToApp, logoutFromApp, createEvent, bookEvent, cancelBooking, deleteEvent} from './helper.js';
import {loginUserObject, eventInfoObject, bookingInfoObject} from './test-data.js'

let bookingRef;

test.beforeEach(async ({page})=>{
    
    await loginToApp(page,loginUserObject.user, loginUserObject.pass)
    await createEvent(page,eventInfoObject);

});

test.afterEach(async ({page}) =>{
    await cancelBooking(page, bookingRef);
    await deleteEvent(page, eventInfoObject.title);
    await logoutFromApp(page);
})


test('Verify Creating New Event', async({page})=>{
    bookingRef = await bookEvent(page, bookingInfoObject);
    
});

