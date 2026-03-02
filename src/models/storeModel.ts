export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
}

export interface Order {
    id: number;
    productId: number;
    quantity: number;
    totalPrice: number;
}

export const products: Product[] = [
    {id: 1, name: "Product 1", price: 100, stock: 10},
    {id: 2, name: "Product 2", price: 200, stock: 20},
    {id: 3, name: "Product 3", price: 300, stock: 30}
];

export const orders: Order[] = [];