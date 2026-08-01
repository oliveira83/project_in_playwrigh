import type { Locator, Page} from '@playwright/test';
import { BasePage } from '../pages/BasePage';


export class Header extends BasePage {

    readonly cartButton: Locator;

    constructor(page: Page) {
        super(page);

        this.cartButton = this.page.locator('[data-test="shopping-cart-link"]');
    }

    async goToCart(): Promise<void> {
        await this.cartButton.click();
    }
}
