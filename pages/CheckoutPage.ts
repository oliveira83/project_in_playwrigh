import type { Page, Locator } from '@playwright/test';
import { Customer } from '../test-data/customers';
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

    async fillYourInformation(customer: Customer): Promise<void>{
        await this.inputFirstName.fill(customer.firstName);
        await this.inputLastName.fill(customer.lastName);
        await this.inputZipCode.fill(customer.zipCode);
    };

    async goToStepCheckoutOverview(): Promise<void> {
        await this.buttonContinue.click();
    };

    async goToCheckoutComplete(): Promise<void> {
        await this.buttonFinish.click();
    };

    async goto(): Promise<void> {
       await super.goto('/checkout-step-one.html')
    }
}
