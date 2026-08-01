import { expect, test as setup } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

const authFile = "playwright/.auth/standard-user.json";

setup("authenticate", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard);

    await expect(inventoryPage.title).toHaveText("Products");

    await page.context().storageState({ path: authFile });
});