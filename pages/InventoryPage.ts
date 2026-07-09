import type { Page, Locator } from '@playwright/test';

export class InventoryPage {
    private readonly buttonAddToCartSauceLabsBackpack: Locator;
    private readonly buttonRemoveFromCartSauceLabsBackpack: Locator;
    readonly cartBadge: Locator;

    constructor(public readonly page: Page) {
        this.buttonAddToCartSauceLabsBackpack = this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.buttonRemoveFromCartSauceLabsBackpack = this.page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartBadge =this.page.locator('[data-test="shopping-cart-badge"]');
    };

    async addProductToCart(){
      await this.buttonAddToCartSauceLabsBackpack.click();
    };

    async removeProductFromCart(){
      await this.buttonRemoveFromCartSauceLabsBackpack.click();
    };

    async goToCart(){
     await this.cartBadge.click()
    };
};