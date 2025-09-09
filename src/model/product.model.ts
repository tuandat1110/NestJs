export class Product {
    id: number;
    categoryId: number;
    productName: string;
    price?: number;

    constructor({id,categoryId,productName,price}: Product){
        this.id = id;
        this.categoryId = categoryId;
        this.productName = productName;
        if(price != null)   this.price = price;
    }
}