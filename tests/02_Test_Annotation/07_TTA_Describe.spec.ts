import{test, expect} from '@playwright/test'
test.describe("login varify the TTA CART", ()=>{

       test("valid credentials", async ({ page }) => {
        await page.goto("https://thetestingacademy.com/");

    });
      test("invalid credentials", async ({ page }) => {
        await page.goto("https://thetestingacademy.com/");
    });
    test.fixme('1checkout paypal',async({page})=>{

    });
    test.skip("2 checkout paypal", async({page})=>{

    });
});