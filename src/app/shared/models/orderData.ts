import { ShoppingCartData } from "./shopping-cart-data";

export class OrderData {
    datePlaced: number;
    items!: any[];

    constructor(public userId: string, public shipping: any, shoppingCart: ShoppingCartData){
        this.datePlaced = new Date().getTime();
        this.items = shoppingCart.items.map(i => {
            return {
            product: {
                title: i.title,
                imageUrl: i.imageUrl,
                price: i.price,
            },
            quantity: i.quantity,
            totalPrice: i.totalPrice
            }
        })
    }
}