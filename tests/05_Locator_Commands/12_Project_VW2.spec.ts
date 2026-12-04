import{test, expect} from '@playwright/test';

test('verify the error message in the vingify free account', async({page})=>{

    await page.goto("https://wingify.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage")

    //css selector
    let useremail =page.locator('#free-trial-step1-email');
        await useremail.fill('swapnil@gmail.com');

        let checkbox=page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox')
        await checkbox.check();

        let agreecheckbox = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox')
        await agreecheckbox.check();

        let submitbutton = page.locator('#submit')

         await submitbutton.click();

})