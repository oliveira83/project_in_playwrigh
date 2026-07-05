import type { Page, Locator } from '@playwright/test';

export class LoginPage{
    private readonly inputUsername: Locator;
    private readonly inputPassword: Locator;
    private readonly buttonLogin: Locator;
    readonly title = this.page.locator('[data-test="title"]');
    readonly error = this.page.locator('[data-test="error"]');


    constructor(public readonly page: Page) {
        this.inputUsername = this.page.locator('[data-test="username"]');
        this.inputPassword = this.page.locator('[data-test="password"]');
        this.buttonLogin = this.page.locator('[data-test="login-button"]');
    };

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    };

    async login(username: string, password: string){
        await this.inputUsername.fill(username);
        await this.inputPassword.fill(password);
        await this.buttonLogin.click();
    }
};

