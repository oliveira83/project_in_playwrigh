import { test, expect } from '../fixtures/test.fixture';
import { getProduct } from '../test-data/products'
import { customers } from '../test-data/customers'


test('Fluxo de compra de produto', async ({ inventoryPage, checkoutPage, cartPage, header }) => {
    await inventoryPage.goto();
    await inventoryPage.addProductToCart(getProduct('backpack'));
    await header.goToCart();
    await cartPage.goToCheckout();
    await checkoutPage.fillYourInformation(customers.standard);
    
    await checkoutPage.goToStepCheckoutOverview();
    await expect(checkoutPage.titleOverview).toHaveText('Checkout: Overview');
    
    await checkoutPage.goToCheckoutComplete();
    await expect(checkoutPage.headerSuccessMessage).toHaveText('Thank you for your order!');
});
