class LoginPage {
    constructor(page){
        this.page=page;
        this.userNameInput=page.getByPlaceholder("email@example.com");
        this.passwordInput=page.getByPlaceholder("enter your passsword");
        this.loginButton=page.getByRole('button', {name: "Login"});
        this.forgotPasswordLink=page.getByText("Forgot password?");
        this.incorrectEmailOrPasswordError=page.locator(".toast-message");

    }

    async goto(){
        await this.page.goto("/client");

    }

    async login(username,password){
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState("load");
    }

    async invalidLogin(username,password)
    {
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState("load");
    }


}

module.exports={LoginPage};