const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pageobjects/LoginPage');
const testdata = require("../../testdata/testdataForValidation.json");
const { DashBoardPage } = require('../../pageobjects/DashBoardPage');


test.describe("login with valid and invalid credentials", () => {

    test("my first login pom test", async ({ page }) => {

        const loginpage = new LoginPage(page);
        await loginpage.goto('/');
        await loginpage.login(process.env.USER_1_USERNAME, process.env.USER_1_PASSWORD);
        const title = await page.title();
        console.log("title of the page is ::", title)
        await expect(page).toHaveTitle(testdata.dashboardPageTitle);
    })

    test("login with invalid credentials", async ({ page }) => {

        const loginpage = new LoginPage(page);
        await loginpage.goto('/');
        await loginpage.invalidLogin(process.env.USER_1_USERNAME, process.env.USER_1_PASSWORD + "123");
        const errorMESSAGE = await loginpage.incorrectEmailOrPasswordError.innerText();
        console.log(errorMESSAGE)
        await expect(loginpage.incorrectEmailOrPasswordError).toHaveText(testdata.errorMessage);

    })

})

test("add product to cart", async ({ page }) => {
    const loginpage = new LoginPage(page);
    const dashboardpage = new DashBoardPage(page)

    await loginpage.goto('/');
    await loginpage.login(process.env.USER_1_USERNAME, process.env.USER_1_PASSWORD);

    await expect(page).toHaveTitle(testdata.dashboardPageTitle);
    console.log("JSON Product:", testdata.productName);

    const addedProduct = await dashboardpage.addProductToCart(
        testdata.productName
    );
    console.log("added product Name : : ", addedProduct)
    await expect(page.getByText("Product Added To Cart")).toBeVisible();

})

test("product count",async ({page})=>{
    const loginpage = new LoginPage(page);
    const dashboardpage = new DashBoardPage(page)

    await loginpage.goto('/');
    await loginpage.login(process.env.USER_1_USERNAME, process.env.USER_1_PASSWORD);

    await dashboardpage.allProductCard.first().waitFor({
    state: 'visible'
            });
    const productCount = await dashboardpage.allProductCard.count();
    console.log("The product count is :: " ,productCount)

    await expect(productCount).toBeGreaterThanOrEqual(testdata.productCount);



})

