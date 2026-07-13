import { test, expect } from '../fixtures/login.fixture';


test('Fluxo de compra de produto', async ({loginPage, inventoryPage, checkoutPage, cartPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart("sauce-labs-backpack");
    await inventoryPage.goToCart();
    await cartPage.goToCheckout();
    await checkoutPage.fillYourInformation('Teste', 'QA', '1700000');
    
    await checkoutPage.goToStepCheckoutOverview();
    await expect(checkoutPage.titleOverview).toHaveText('Checkout: Overview');
    
    await checkoutPage.goToCheckoutComplete();
    await expect(checkoutPage.headerSuccessMessage).toHaveText('Thank you for your order!');
});