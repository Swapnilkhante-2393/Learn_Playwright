// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.
import {test,expect, Locator} from '@playwright/test';
test('verify the error  message in the wyngify', async({page})=>{
    await page.goto("https://app.wingify.com/#/login");
    //css selector
     let userinput:Locator =page.locator('#login-username')
     await userinput.fill('abc@gmail.com')


     let userpassword:Locator=page.locator('#login-password')
     await userpassword.fill('123');
     let loginbutton:Locator=page.locator('#js-login-btn')
           await loginbutton.click();

           await page.waitForTimeout(3000);

        let errorMessage:Locator=page.locator('#js-notification-box-msg');
        let error_message= await errorMessage.innerText();
          console.log("Eroor message is: " + error_message);


})