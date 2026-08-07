import { test, expect } from '../../fixtures/api.fixture';
import { userPayload } from '../../test-data/api/userPayload';

test('Deve consultar um usuário', async ({ userApi }) => {
    const response = await userApi.getUser(1);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();
    expect(body.email).toContain('@');
});

test('Deve consultar um usuario 10', async ({ userApi }) => {
    const response = await userApi.getUser(10);
    expect(response.status()).toBe(200);

    const body = await response.json()
    expect(body.id).toBe(10);
    expect(body.name).toBeTruthy();
    expect(body.email).toContain('@');
});

test('Deve consultar um usuario inexistente', async ({ userApi }) => {
    const response = await userApi.getUser(999)
    expect(response.status()).toBe(404);
});

test('Deve criar um usuario', async ({ userApi }) => {;
    const response = await userApi.createUser(userPayload.standard);

    expect(response.status()).toBe(201);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.name).toBe(userPayload.standard.name);
    expect(body.username).toBe(userPayload.standard.username);
    expect(body.email).toBe(userPayload.standard.email);
    expect(body.id).toBeTruthy();
});

test('Deve atualizar um usuario com patch', async ({ userApi }) => {

    const response = await userApi.patchUser(10, {email: "patchTesteQA@teste.com"});
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.email).toBe('patchTesteQA@teste.com');
    expect(body.id).toBe(10);

});

test('Deve atualizar um usuario com update', async ({ userApi }) => {

    const response = await userApi.updateUser(10, userPayload.update);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.name).toBe(userPayload.update.name);
    expect(body.username).toBe(userPayload.update.username);
    expect(body.email).toBe(userPayload.update.email);
    expect(body.id).toBe(10);

});

test('Deve excluir um usuario', async ({userApi}) => {

    const response = await userApi.deleteUser(10);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
});
