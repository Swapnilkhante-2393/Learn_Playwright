import{test, expect} from '@playwright/test'
test('verify the the testing academy',async({page})=>{

});
//never exicute
// test.skip('verify',async({page})=>{});

//use test.only() temporaly focus on the single test case and ignor other test cases
// test.only('verify test case',async({page})=>{})

//use test.fail() to mark the test case as expected to fail
// test.fail('verify test cases',async({page})=>{});

//use fixme() to ,arl the test case as expected to fail and also to provided the resion of failure
// test.fixme('verify the case',async({page})=>{});

//test.slow() to mark the test case as slow and also provided the resion forslow
test('verify test cases', async({page})=>{
    // test.slow();
    console.log(test.info().slow);

});
test('mobile layout', async ({ page, browserName }) => {
  // test.fixme(browserName === 'webkit', 'Safari renders menu wrong');

  await page.goto("https://sdet.live");



});