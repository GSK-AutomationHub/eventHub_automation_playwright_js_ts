import {test, expect} from '@playwright/test';
import {loginToApp, createEvent, deleteEvent, logoutFromApp} from './helper.js';
import {loginUserObject, eventInfoObject} from './test-data.js'

test.beforeEach(async ({page})=>{
    
    await loginToApp(page,loginUserObject.user, loginUserObject.pass)

});

test.afterEach(async ({page})=>{
    
    await deleteEvent(page,eventInfoObject.title)
    await logoutFromApp(page)

});


test('Verify Creating New Event', async({page})=>{
    await createEvent(page,eventInfoObject);    

});

