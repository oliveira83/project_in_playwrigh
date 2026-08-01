import type { Page, Locator } from '@playwright/test';
import { User, UserData } from '../test-data/users';
import { BasePage } from './BasePage'


export class LoginPage extends BasePage {
    private readonly inputUsername: Locator;
    private readonly inputPassword: Locator;
    private readonly buttonLogin: Locator;
    readonly error: Locator;

    constructor(page: Page) {
        super(page);

        this.inputUsername = this.page.locator('[data-test="username"]');
        this.inputPassword = this.page.locator('[data-test="password"]');
        this.buttonLogin = this.page.locator('[data-test="login-button"]');
        this.error = this.page.locator('[data-test="error"]');
    };

    async goto(): Promise<void> {
        await super.goto();
    };

    async login(user: UserData): Promise<void>{
        await this.inputUsername.fill(user.username);
        await this.inputPassword.fill(user.password);
        await this.buttonLogin.click();
    };
}
