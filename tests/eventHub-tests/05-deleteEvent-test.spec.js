import {test, expect} from '@playwright/test';
import {loginToApp, createEvent, deleteEvent} from './helper.js';
import {loginUserObject, eventInfoObject} from './test-data.js'

test.beforeEach(async ({page})=>{
    
    await loginToApp(page,loginUserObject.user, loginUserObject.pass);
    await createEvent(page,eventInfoObject);

});


test('Verify Deletig Existing Event', async({page})=>{
    await deleteEvent(page,"Music Concert");
    
});
