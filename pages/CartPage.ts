import type { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly inventoryItem: Locator
    
    constructor(public readonly page: Page){
        this.inventoryItem = this.page.locator('[data-test="inventory-item"]');
    }
}