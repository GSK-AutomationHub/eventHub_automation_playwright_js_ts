import {test, expect} from '@playwright/test';
import * as helper from './helper.js';
import * as testData from './test-data.js';


let bookingRef='';

test.beforeEach(async ({page})=>{

    //await helper.registerToApp(page, testData.registerUserObject.user, testData.registerUserObject.pass)
    await helper.loginToApp(page, testData.loginUserObject.user, testData.loginUserObject.pass)
    
});

test.afterEach(async ({page}) =>{
   await helper.logoutFromApp(page);
})


test('Verify E2E Event Flow', async({page})=>{
    await helper.createEvent(page,testData.eventInfoObject);
    bookingRef = await helper.bookEvent(page, testData.bookingInfoObject);
    await helper.cancelBooking(page, bookingRef);
    await helper.deleteEvent(page, testData.eventInfoObject.title);
    
});
