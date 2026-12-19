const {test,expect}=require('@playwright/test')

test('new test for feature/playwright-framework-setup',async ({page}))
{
    await page.goto('https://www.way2automation.com/angularjs-protractor/banking/#/login');
    await expect(page).toHaveTitle(/Protractor practice website - Banking App/);
}

test("new test written for main branch from github",async ({page})=>{
    console.log("This is the github changes from the github main branch);
})
