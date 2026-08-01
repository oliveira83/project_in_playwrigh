import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage'


export class CartPage extends BasePage {
    readonly inventoryItem: Locator;
    readonly buttonCheckout: Locator;
    
    constructor(page: Page){
        super(page)
        
        this.inventoryItem = this.page.locator('[data-test="inventory-item"]');
        this.buttonCheckout = this.page.locator('[data-test="checkout"]');
    };

    async goToCheckout(): Promise<void> {
       await this.buttonCheckout.click();
    };
    
    async goto(): Promise<void> {
        await super.goto('/cart.html');
    };
}
