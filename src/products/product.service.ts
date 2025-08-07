import { Injectable } from "@nestjs/common";
import { promises } from "dns";
import { ProductDto } from "src/dto/product.dto";
import { Product } from "src/model/product.model";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class ProductService{

    constructor(private readonly prisma: PrismaService){};

    private products: Product[] = [
        new Product({ id: 1, categoryId: 1, productName: 'Laptop Dell XPS 13', price: 25000000 }),
        new Product({ id: 2, categoryId: 1, productName: 'MacBook Pro M2', price: 32000000 }),
        new Product({ id: 3, categoryId: 2, productName: 'iPhone 14 Pro Max', price: 29000000 }),
        new Product({ id: 4, categoryId: 2, productName: 'Samsung Galaxy S23', price: 24000000 }),
        new Product({ id: 5, categoryId: 3, productName: 'Tai nghe AirPods Pro', price: 5500000 }),
        new Product({ id: 6, categoryId: 3, productName: 'Loa Bluetooth JBL', price: 3200000 }),
        new Product({ id: 7, categoryId: 4, productName: 'Màn hình LG UltraWide', price: 8500000 }),
        new Product({ id: 8, categoryId: 4, productName: 'Bàn phím cơ Keychron K2', price: 2100000 }),
        new Product({ id: 9, categoryId: 5, productName: 'Chuột Logitech MX Master 3', price: 2500000 }),
        new Product({ id: 10, categoryId: 5, productName: 'Webcam Logitech C920', price: 2000000 }),
    ];

    async getProducts(): Promise<Product[]> {
        return this.prisma.product.findMany();
    }

    async createProduct(productDto: ProductDto): Promise<Product> {
        const rs = this.prisma.product.create({
            data: {
                ...productDto,
            },
        })
        return rs;
    }


    async detailProduct(id: number): Promise<Product> {
        return this.prisma.product.findUnique({
            where: {
                id: id,
            },
        });
    }
    
    async updateProduct(id: number,productDto: ProductDto): Promise<Product> {
        const rs = this.prisma.product.update({
            data: {
                ...productDto,
            },
            where: {
                id: id,
            },
        });
        return rs;
    }
    
    async deleteProduct(id: string): Promise<Product> {
        return this.prisma.product.delete({
            where: {
                id: Number(id),
            },
        });
    } 
}