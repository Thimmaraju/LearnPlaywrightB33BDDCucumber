import { expect } from '@playwright/test';
import  { Given, When, Then } from '@cucumber/cucumber'

Given('User Launch Application', async function () {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
});

When('User enter username {string} and password {string}', async function (username, password) {

    await page.locator('//input[@name="username"]').fill(username)
    await page.locator('input[name="password"]').fill(password)

});


When('User clicks on login Button', async function () {


    await page.locator('button[type="submit"]').click()
});

Then('User should be navigated to dashboard Page', async function () {

    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    await page.waitForTimeout(3000)
    await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible()
});

Then('User should get login error Message', async function () {

    await expect(page.locator("//p[text()='Invalid credentials']")).toBeVisible()

});