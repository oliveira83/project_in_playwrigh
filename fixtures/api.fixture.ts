import { APIRequest, APIRequestContext, test as base } from '@playwright/test'
import { UsersApi } from '../api/userApi'

type ApiFixtures = {
    userApi: UsersApi;
}

export const test = base.extend<ApiFixtures>({
    
    userApi: async ({request}, use) =>{
        const userApi = new UsersApi(request);

        await use(userApi);
    }   
});

export { expect } from '@playwright/test';