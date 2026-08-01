export type Customer = {
    firstName: string,
    lastName: string,
    zipCode: string
}

export const customers = {
    standard: {
        firstName: 'Teste',
        lastName: 'QA',
        zipCode: '12345'
    }
}as const;
