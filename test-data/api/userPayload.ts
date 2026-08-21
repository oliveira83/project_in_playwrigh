export type UserPayload = {
    name: string,
    username: string,
    email: string
}

export const userPayload = {
    standard: {
        name: "Teste",
        username: "testeQA",
        email: "testeQA@teste.com"
    },
    update: {
        name: "TesteAlterado",
        username: "testeQAAlterado",
        email: "testeQAAlterado@teste.com"
    }
}as const satisfies Record<string, UserPayload>;

export type CreatedUser = UserPayload & {
    id: number;
}