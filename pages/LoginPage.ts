import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
    private readonly inputUsername: Locator;
    private readonly inputPassword: Locator;
    private readonly buttonLogin: Locator;
    readonly title: Locator;
    readonly error: Locator;


    constructor(page: Page) {
        super(page);

        this.inputUsername = this.page.locator('[data-test="username"]');
        this.inputPassword = this.page.locator('[data-test="password"]');
        this.buttonLogin = this.page.locator('[data-test="login-button"]');
        this.title = this.page.locator('[data-test="title"]');
        this.error = this.page.locator('[data-test="error"]');
    };

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    };

    async login(username: string, password: string){
        await this.inputUsername.fill(username);
        await this.inputPassword.fill(password);
        await this.buttonLogin.click();
    }
}
