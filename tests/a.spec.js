import { test, expect } from '@playwright/test';

test.only('Login test', async ({ page }) => {

    await page.goto('https://srivyn.hirevyn.com/web/login?redirect=%2Fodoo%3F');

    await page.locator('#login').fill('srinivasapavan.b@srivyn');
    console.log(await page.locator('#login').inputValue());
    //await page.pause()

    await page.locator('#password').fill('54');

    await page.locator('[class="login-btn-primary btn-block"]').click();
    await page.pause();

    console.log(await page.locator('[class="login-alert login-alert-danger"]').textContent());
     //await page.pause();
    await expect(page.locator('[class="login-alert login-alert-danger"]'))
    .toContainText("Wrong login/password");

    await page.locator('#login').fill('srinivasapavan.b@srivyn');
});