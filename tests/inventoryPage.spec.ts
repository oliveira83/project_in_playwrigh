import { test, expect } from '../fixtures/test.fixture';
import { products } from '../test-data/products'

test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
});

test('Adiciona produto no carrinho', async ({inventoryPage, header}) => {
    await inventoryPage.addProductToCart(products.backpack);
    await expect(header.cartButton).toHaveText('1');
});

test('Adiciona produto e remove do carrinho', async  ({inventoryPage, cartPage}) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.removeProductFromCart(products.backpack);
    // await expect(cartPage.inventoryItem).toBeHidden();
});

test('Adiciona produto no carrinho e acessa a página', async ({inventoryPage, cartPage, header}) => {
    await inventoryPage.addProductToCart(products.backpack);
    await header.goToCart();
    await expect(cartPage.inventoryItem).toBeVisible();
});
