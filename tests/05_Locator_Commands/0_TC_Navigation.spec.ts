import{test, expect} from '@playwright/test'
test('verify the page loded',async({page})=>{
     await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",
        {
timeout:1000,
waitUntil:'load',
referer:'https://google.com'

        }
     )
});