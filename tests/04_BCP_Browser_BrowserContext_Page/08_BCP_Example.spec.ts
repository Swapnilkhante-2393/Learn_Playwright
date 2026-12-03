import { test, expect, chromium, Page } from '@playwright/test';

test('Browser, BrowserContext and Page example', async () => {

    // Launch Browser
    const browser = await chromium.launch({ headless: false });

    // Create Browser Context
    const context1 = await browser.newContext();

    // Create Page
    let page: Page = await context1.newPage();

    console.log("Page opened");

    // Cleanup - Reverse order
    await page.close();
    await context1.close();
    await browser.close();

});