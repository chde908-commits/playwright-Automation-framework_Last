const {test,expect}=require("@playwright/test");

test("login to rahul app@Smoke", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/client");
    let title=await page.title();
    console.log(title);
    await expect(page).toHaveTitle(/Let's Shop/)

})

test("text2 @Regression", async({page})=>{

    await page.goto("/client");
    await page.getByPlaceholder("email@example.com").fill("chde908@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Test@1234");
    await page.locator("#login").click();
    await page.waitForLoadState("load");
    const currentTitle=await page.title();
    console.log("currentTitle is ",currentTitle)
    console.log("Current ENV:", process.env.ENV);
    // if(true){X
    //     test.fail();
    // }
    console.log("abcd") 
    //noofnnrjkfnjk

   
    await expect(page).toHaveTitle(currentTitle);
    
})
test("test 3",async ({page})=>{
    console.log(process.env.BASE_URL);
    await page.goto("/client");
    console.log("Current ENV:", process.env.ENV);
    await page.getByPlaceholder("email@example.com").fill("chde908@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Test@1234");
    await page.locator("#login").click();

    await page.waitForLoadState("load");
    await page.locator("//div[@class='container']//div[1]//div[1]//div[1]//button[2]").click();

    await page.waitForTimeout(3000)
})

test("test 00 from git hub updated ", async ({page})=>
     {
         console.log("updated the code from github directtly")
     })

test.only("test4",async ({page})=>{
    await page.goto("/client");
    
    
})

