import { test, expect } from '../fixtures/login.fixture';


test.beforeEach(async ({loginPage}) => {
    await loginPage.login('standard_user', 'secret_sauce');
});

test('Adiciona produto no carrinho', async ({inventoryPage}) => {
    await inventoryPage.addProductToCart("sauce-labs-bike-light");
    await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('Adiciona produto e remove do carrinho', async  ({inventoryPage}) => {
    await inventoryPage.addProductToCart("sauce-labs-bike-light");
    await inventoryPage.removeProductFromCart("sauce-labs-bike-light");
    await expect(inventoryPage.cartBadge).toBeHidden();
});

test('Adiciona produto no carrinho e acessa a página', async ({inventoryPage, cartPage}) => {
    await inventoryPage.addProductToCart("sauce-labs-bike-light");
    await inventoryPage.goToCart();
    await expect(cartPage.inventoryItem).toBeVisible();
});