import type { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly inventoryItem: Locator;
    readonly buttonCheckout: Locator;
    
    constructor(public readonly page: Page){
        this.inventoryItem = this.page.locator('[data-test="inventory-item"]');
        this.buttonCheckout = this.page.locator('[data-test="checkout"]');
    };

    async goToCheckout(){
       await this.buttonCheckout.click();
    };
};
