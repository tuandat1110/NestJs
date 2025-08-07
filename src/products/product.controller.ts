import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, ValidationPipe } from '@nestjs/common';
import { ProductService } from './product.service';
import { ResponseData } from 'src/global/globalClass';
import { HttpMessage } from 'src/global/globalEnum';
import { Product } from 'src/model/product.model';
import { ProductDto } from 'src/dto/product.dto';

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService){}

    @Get()
    async getProducts(): Promise<ResponseData<Product[]>> {
        try {
            const products = await this.productService.getProducts();
            return new ResponseData<Product[]>(products, 200, HttpMessage.SUCCESS);
        } catch (error) {
            return new ResponseData<null>(null, 404, HttpMessage.ERROR);
        }
    }

    @Post()
    async createProduct(@Body(new ValidationPipe()) productDto: ProductDto): Promise<ResponseData<Product>> {
        try{
            const rs = await this.productService.createProduct(productDto);
            return new ResponseData<Product>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Product>(null,404,HttpMessage.ERROR);
        }
    }

    @Get('/:id')
    async detailProduct(@Param('id') id: string): Promise<ResponseData<Product>> {
        try{
            const rs: Product = await this.productService.detailProduct(Number(id));
            return new ResponseData<Product>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<null>(null,404,HttpMessage.ERROR);
        }
    }
    
    @Put('/:id')
    async updateProduct(@Param('id') id: string,@Body(new ValidationPipe())productDto: ProductDto): Promise<ResponseData<Product>>{
        try{
            const rs = await this.productService.updateProduct(Number(id),productDto)
            return new ResponseData<Product>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Product>(null,404,HttpMessage.ERROR);
        }
    }
    
    @Delete('/:id')
    async deleteProduct(@Param('id') id: string): Promise<ResponseData<Product>> {
        try{
            const rs = await this.productService.deleteProduct(id);
            return new ResponseData<Product>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Product>(null,404,HttpMessage.ERROR);
        }
    } 

}

