import { test as base } from '@playwright/test'
import { UsersApi } from '../api/userApi'
import { CreatedUser, userPayload } from '../test-data/api/userPayload';

type ApiFixtures = {
    userApi: UsersApi;
    createdUser: CreatedUser
}

export const test = base.extend<ApiFixtures>({

    userApi: async ({request}, use) =>{
        const userApi = new UsersApi(request);

        await use(userApi);
    },
    
    createdUser: async ({userApi}, use) => {
        const response = await userApi.createUser(userPayload.standard);
        const user = await response.json();

        await use(user)
        await userApi.deleteUser(user.id);
    }
});

export { expect } from '@playwright/test';