import { expect } from '@playwright/test';
import { Given, When, Then } from '@cucumber/cucumber'

When('User clicks on PIM Menu', async function () {

    await page.locator('//a[@href="/web/index.php/pim/viewPimModule"]').click()
});

When('User clicks on Add Employee', async function () {

    await page.locator("//a[text()='Add Employee']").click()

});

 When('User Enter firstname {string} and lastname {string}', async function (firstname, lastname) {
      
    await page.locator('//input[@name="firstName"]').fill(firstname)

     await page.locator('//input[@name="lastName"]').fill(lastname)
         });


When('User clicks on Save Button',  async function () {
     
    await page.locator('button[type="submit"]').click()
         });

  Then('User should be navigated to employee personal details page', async function () {
           
    await expect(page.locator("//h6[text()='Personal Details']")).toBeVisible()
         });

    Then('User should see error Message for firstname and lastname fields', async function () {
         
        await expect(page.locator("(//span[text()='Required'])[1]")).toBeVisible()
         await expect(page.locator("(//span[text()='Required'])[2]")).toBeVisible()

         });