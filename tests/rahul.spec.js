const {test,expect}=require("@playwright/test");

test("login to rahul app@Smoke", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/client");
    let title=await page.title();
    console.log(title);
    await expect(page).toHaveTitle(/Let's Shop/)

})

test("text2 @Regression", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill("chde908@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Test@1234");
    await page.locator("#login").click();
    await page.waitForLoadState("load");
    const currentTitle=await page.title();
    console.log("currentTitle is ",currentTitle)

    await page.waitForTimeout(5000)
    await expect(page).toHaveTitle(currentTitle);
    
})