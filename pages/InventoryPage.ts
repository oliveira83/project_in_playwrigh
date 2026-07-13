import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage'

export class InventoryPage extends BasePage {
    readonly cartBadge: Locator;


    constructor(page: Page) {
        super(page);

        this.cartBadge =this.page.locator('[data-test="shopping-cart-badge"]');
    };

    async addProductToCart(productName: string){
      const buttonAddToCart = this.page.locator(`[data-test="add-to-cart-${productName}"]`);
     
      await buttonAddToCart.click();
    };

    async removeProductFromCart(productName: string){
      const buttonRemoveFromCart = this.page.locator(`[data-test="remove-${productName}"]`);
     
      await buttonRemoveFromCart.click();
    };

    async goToCart(){
     await this.cartBadge.click()
    };
}
