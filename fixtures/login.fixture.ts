import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage} from '../pages/CartPage';
import { InventoryPage} from '../pages/InventoryPage';


type MyFixtures = { 
    loginPage: LoginPage;
    cartPage: CartPage;
    inventoryPage: InventoryPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await use(loginPage);
    },
    cartPage: async ({page}, use) => {
        const cartPage = new CartPage(page);
        
        await use(cartPage);
    },
    inventoryPage: async ({page}, use) => {
        const inventoryPage = new InventoryPage(page);

        await use(inventoryPage);
    }
});

export { expect } from '@playwright/test';