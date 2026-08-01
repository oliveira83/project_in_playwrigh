import type { Page } from '@playwright/test';


export class BasePage {

    constructor(protected readonly page: Page) {}

    protected async goto(path = ''){
        await this.page.goto(path);
    };
}
