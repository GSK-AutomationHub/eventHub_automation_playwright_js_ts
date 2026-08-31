import {test, expect} from '@playwright/test';
import {loginToApp, logoutFromApp, createEvent, bookEvent, cancelBooking, deleteEvent} from './helper.js';
import {loginUserObject, eventInfoObject, bookingInfoObject} from './test-data.js'

let bookingRef='';

test.beforeEach(async ({page})=>{
    
    await loginToApp(page,loginUserObject.user, loginUserObject.pass)
    await createEvent(page,eventInfoObject);
    bookingRef = await bookEvent(page, bookingInfoObject);

});


test('Verify Cancelling Existing Event', async({page})=>{
    await cancelBooking(page, bookingRef);
    
});

test.afterEach(async ({page}) =>{
    await deleteEvent(page, eventInfoObject.title);
    await logoutFromApp(page);
})

