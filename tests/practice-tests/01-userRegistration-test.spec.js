import {test, expect} from '@playwright/test';
import {registerToApp, logoutFromApp} from './helper.js';
import {registerUserObject} from './test-data.js'

test("Register New User to EventHub", async({page})=>{

    await registerToApp(page, registerUserObject.user ,registerUserObject.pass)

});

test.afterEach(async({page})=>{
    await logoutFromApp(page);
})