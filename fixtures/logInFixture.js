const {test: base,expect}=require('@playwright/test');

const test=base.extend({
    loggedInMemberUser: async({page},use)=>{
    await page.goto("/client");
    
    await page.getByPlaceholder("email@example.com").fill("chde908@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Test@1234");
    await page.locator("#login").click();
    await page.waitForLoadState("load");

    await expect(page).toHaveURL(/dashboard/);
    await use(page);
    }

})

module.exports={test,expect}