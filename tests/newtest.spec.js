const {test,expect}=require('@playwright/test')

test('new test for feature/playwright-framework-setup',async ({page})=>{
    await page.goto('https://www.way2automation.com/angularjs-protractor/banking/#/login');
    await expect(page).toHaveTitle(/Protractor practice website - Banking App/);
})

test ("new example", async ({page})=>{
    await page.goto('https://www.way2automation.com/angularjs-protractor/banking/#/login');
    await expect(page).toHaveURL("https://www.way2automation.com/angularjs-protractor/banking/#/login");
})


