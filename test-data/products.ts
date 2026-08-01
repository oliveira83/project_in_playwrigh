export const products = {
    
    backpack: {
        id: 'sauce-labs-backpack',
        name: 'Sauce Labs Backpack',
        price: '$29.99'
    },
    
    bikeLight: {
        id: 'sauce-labs-bike-light',
        name: 'Sauce Labs Bike Light',
        price: '$9.99'
    },

    tShirt: {
        id: 'sauce-labs-bolt-t-shirt',
        name: 'Sauce Labs Bolt T-Shirt',
        price: '$15.99'
    },

    fleeceJacket: {
        id: 'sauce-labs-fleece-jacket',
        name: 'Sauce Labs Fleece Jacket',
        price: '$49.99'
    },

    shirtRed: {
        id: 'test.allthethings()-t-shirt-(red)',
        name: 'Test.allTheThings() T-Shirt (Red)',
        price: '$29.99'
    }
    
}as const;

export type ProductName = keyof typeof products;

export type Product = typeof products[keyof typeof products];

export function getProduct(name: ProductName) {
    return products[name];
}