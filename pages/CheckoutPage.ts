import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage'

export class CheckoutPage extends BasePage {
    private readonly inputFirstName: Locator;
    private readonly inputLastName: Locator;
    private readonly inputZipCode: Locator;
    private readonly buttonContinue: Locator;
    private readonly buttonFinish: Locator;
    readonly titleOverview: Locator;
    readonly headerSuccessMessage = this.page.locator('[data-test="complete-header"]');

    constructor(page: Page){
        super(page);

        this.inputFirstName = this.page.locator('[data-test="firstName"]');
        this.inputLastName = this.page.locator('[data-test="lastName"]');
        this.inputZipCode = this.page.locator('[data-test="postalCode"]');
        this.buttonContinue = this.page.locator('[data-test="continue"]');
        this.titleOverview = this.page.locator('[data-test="title"]');
        this.buttonFinish = this.page.locator('[data-test="finish"]');
    };

    async fillYourInformation(firstName: string, lastName: string, zipCode: string){
        await this.inputFirstName.fill(firstName);
        await this.inputLastName.fill(lastName);
        await this.inputZipCode.fill(zipCode);
    };

    async goToStepCheckoutOverview(){
        await this.buttonContinue.click();
    };

    async goToCheckoutComplete(){
        await this.buttonFinish.click();
    };
}
