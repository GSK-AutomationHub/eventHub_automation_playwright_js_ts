import {test, expect} from '@playwright/test';
import {loginToApp, logoutFromApp} from './helper.js';
import {loginUserObject} from './test-data.js'

test.afterEach(async({page})=>{
    await logoutFromApp(page);

});

test("Verify Successful Login to EventHub", async({page})=>{

    await loginToApp(page, loginUserObject.user, loginUserObject.pass);


});