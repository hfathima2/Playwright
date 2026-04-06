import { Page } from "@playwright/test";

export class loginpage{

    readonly usernmae;
    readonly password;
    readonly loginButton;
    constructor(private page: Page) {
        this.usernmae = this.page.locator("#username");
        this.password = this.page.locator("#password");
        this.loginButton = this.page.getByRole("button", {name: "Login"});
    }

    async loginfunction(url: string, username: string, password: string){
        await this.page.goto(url);
        await this.usernmae.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }


}

