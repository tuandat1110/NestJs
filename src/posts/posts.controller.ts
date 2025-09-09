import { Body, Controller,Delete,Get,Param,Put,ValidationPipe } from '@nestjs/common';
import { Post } from '@nestjs/common';
import { PostDto } from 'src/dto/post.dto';
import { ResponseData } from 'src/global/globalClass';
import { HttpMessage } from 'src/global/globalEnum';
import { Posts } from 'src/model/post.model';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
    constructor(private readonly postService: PostsService){}

    @Post()
    async createPost(@Body(new ValidationPipe())post: PostDto): Promise<ResponseData<Posts>> {
        try{
            const rs = await this.postService.createPost(post);
            return new ResponseData<Posts>(rs, 200, HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Posts>(null, 404, HttpMessage.ERROR);
        }       
    }

    @Get()
    async getAllPosts(): Promise<ResponseData<Posts>> {
        try{
            const rs = await this.postService.getAllPosts();
            return new ResponseData<Posts>(rs, 200, HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Posts>(null, 404, HttpMessage.ERROR);
        }
    }

    @Delete('/:id')
    async deletePost(@Param('id') id: string): Promise<ResponseData<Posts>> {
        try{
            const rs = await this.postService.deletePost(id);
            return new ResponseData<Posts>(rs, 200, HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Posts>(null, 404, HttpMessage.ERROR);
        }
    }

    @Put('/:id')
    async updatePost(@Param('id') id: string, @Body(new ValidationPipe()) postDto: PostDto): Promise<ResponseData<Posts>> {
        try{
            const post: Posts = {...postDto}
            const rs = await this.postService.updatePost(id,post);
            return new ResponseData<Posts>(rs, 200, HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<Posts>(null, 404, HttpMessage.ERROR);
        }
    }
}
