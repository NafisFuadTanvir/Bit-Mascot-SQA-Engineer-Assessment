import { Page } from '@playwright/test';
export class Loginpage {
    constructor(private page: Page) { }

    async login(username: string, password: string) {
         await this.page.goto("https://www.saucedemo.com/")
         await this.page.getByRole("textbox",{name:"Username"}).fill(username)
         await this.page.getByRole("textbox",{name:"Password"}).fill(password)
         await this.page.getByRole("button",{name:"Login"}).click()

    }

}