import {test, expect} from '@playwright/test'

test('Selectors Demo', async ({page})=>
{
    await page.goto('https://www.saucedemo.com/')
    await page.pause()
    //using any object property 
    await page.click('id=user-name')
    await page.locator('[id=user-name]').click()
    await page.locator('id=user-name').fill('edisin')
    await page.locator('[id=user-name]').fill('evans')
    //using CSS Selector
    //login-button
    await page.locator('#login-button').click()
    await page.pause()
    //using playwright selector
     await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce')
     //using text
     await page.locator('text=LOGIN').click()
     await page.locator('input:has-text("LOGIN")').click()
}) 