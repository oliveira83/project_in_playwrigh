import { Page, Locator, expect } from '@playwright/test';
import { Product } from '../test-data/products';
import { BasePage } from './BasePage'


export class InventoryPage extends BasePage {

    readonly title: Locator;

    constructor(page: Page) {
        super(page);

        this.title = this.page.locator('[data-test="title"]');

    };

    async addProductToCart(product: Product): Promise<void> {
      const buttonAddToCart = this.page.locator(`[data-test="add-to-cart-${product.id}"]`);
      
      await buttonAddToCart.click();
      
    };

    async removeProductFromCart(product: Product): Promise<void> {
      const buttonRemoveFromCart = this.page.locator(`[data-test="remove-${product.id}"]`);
     
      await buttonRemoveFromCart.click();
    };

    async goto(): Promise<void> {
      
      await super.goto('/inventory.html');
  }
}
      
