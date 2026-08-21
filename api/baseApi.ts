import { APIRequestContext } from "@playwright/test";


export abstract class BaseApi {
    protected readonly baseUrl = 'https://jsonplaceholder.typicode.com';
    
    constructor(
        protected request: APIRequestContext,
    ) {}
}
