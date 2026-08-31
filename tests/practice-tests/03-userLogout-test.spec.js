import {test,expect} from '@playwright/test'
import { loginToApp, logoutFromApp } from './helper'
import { loginUserObject } from './test-data';

test.beforeEach(async({page}) =>{
    await loginToApp(page, loginUserObject.user, loginUserObject.pass)
});

test('Verify App Logout Feature', async ({page}) =>{
    await logoutFromApp(page);

});