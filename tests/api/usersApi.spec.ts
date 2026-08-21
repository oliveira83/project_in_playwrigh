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

test('Deve criar um usuario', async ({ userApi }) => {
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

    const response = await test.step('Atualiza os dados do usuario', async () => {
        return await userApi.updateUser(10, userPayload.update);
       
    });
    
    await test.step('Validar resposta HTTP', async () => {
        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();
       
    });

    await test.step('Validar dados atualizados', async () => {
        const body = await response.json();
        expect.soft(body.name).toBe(userPayload.update.name);
        expect.soft(body.username).toBe(userPayload.update.username);
        expect.soft(body.email).toBe(userPayload.update.email);
        expect.soft(body.id).toBe(10);
       
    });
});

test('Deve excluir um usuario', async ({userApi}) => {

    const response = await userApi.deleteUser(10);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
});

test('Deve trabalhar com um usuario criado', async ({createdUser}) => {
    expect(createdUser.name).toBe(userPayload.standard.name);
});

test('Deve exibir um usuario mockado', async({page}) => {

    await page.route('**/users/1', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                id: 1,
                name: 'Usuario Mockado',
                email: 'mock@teste.com'
            })
        })
    });

    await page.setContent(`
        <button id="load">Carregar usuário</button>
        <div id="name"></div>

        <script>
            document.querySelector('#load').addEventListener('click', async () => {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/users/1'
                );

                const user = await response.json();

                document.querySelector('#name').textContent = user.name;
            });
        </script>
    `);

    await page.locator('#load').click();
    await expect(page.locator('#name'))
    .toHaveText('Usuario Mockado');

});

test('Deve exibir erro ao carregar usuario', async({page}) => {

    await page.route('**/users/1', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
                name: 'Erro ao carregar usuário',
            })
        })
    });

    await page.setContent(`
        <button id="load">Carregar usuário</button>
        <div id="name"></div>

        <script>
            document.querySelector('#load').addEventListener('click', async () => {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/users/1'
                );

                if(!response.ok){
                    document.querySelector('#name').textContent = 'Erro ao carregar usuário';

                    return;
                }

                
            });
        </script>
    `);

    await page.locator('#load').click();
    await expect(page.locator('#name'))
    .toHaveText('Erro ao carregar usuário');

});

test('Deve alterar o nome do usuario', async ({page}) => {
    await page.route('**/users/1', async route => {
        const response = await route.fetch();

        const body = await response.json();
        body.name = 'Nome alterado pelo Playwright'
        await route.fulfill({ 
            response, 
            json: body 
        });
    });

    await page.setContent(`
        <button id="load">Carregar usuário</button>
        <div id="name"></div>

        <script>
            document.querySelector('#load').addEventListener('click', async () => {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/users/1'
                );

                const body = await response.json()

                document.querySelector('#name').textContent = body.name;

                
            });
        </script>
    `);
    await page.locator('#load').click();
    await expect(page.locator('#name')).toHaveText('Nome alterado pelo Playwright')
});

test('Deve validar o que o front enviou', async ({page}) => {
    const requestPromise = page.waitForRequest(
        request =>
            request.url().includes('/users') &&
            request.method() === 'POST'
    );

    const responsePromise = page.waitForResponse(
        response =>
            response.url().includes('/users') &&
            response.request().method() === 'POST'
    );

    await page.setContent(`
        <input id="name" />
        <input id="email" />
        <button id="save">Salvar</button>

        <script>
        document.querySelector('#save').addEventListener('click', async () => {
                await fetch('https://jsonplaceholder.typicode.com/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: document.querySelector('#name').value,
                        email: document.querySelector('#email').value
                    })
                });
            });
        </script>
    `)
    await page.locator('#name').fill('Felipe');
    await page.locator('#email').fill('felipe@teste.com');
    await page.getByRole('button', { name: 'Salvar' }).click();

    const request = await requestPromise;

    expect(request.postDataJSON()).toEqual({
        name: 'Felipe',
        email: 'felipe@teste.com'
    });

    const response = await responsePromise
    expect(response.status()).toBe(201);
    expect(response.ok()).toBeTruthy();
    

    const body = await response.json()

    expect(body.name).toBe('Felipe');
    expect(body.email).toBe('felipe@teste.com');
    expect(body.id).toBeTruthy();
});
