import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { PostDto } from 'src/dto/post.dto';
import { Posts } from 'src/model/post.model';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PostsService {
    constructor(private readonly prisma: PrismaService){}
    async createPost(post: PostDto): Promise<Posts>{
        return this.prisma.post.create({
            data: {
                title: String(post.title),
                content: String(post.content),
                //userId: post.userId
                user: {
                    connect: { id: post.userId }  // 👈 Gán user thông qua quan hệ
                }
            }
        });
    }
    
    async getAllPosts(): Promise<Posts[]>{
        return this.prisma.post.findMany();
    }

    async deletePost(id: string): Promise<Posts>{
        return this.prisma.post.delete({
            where: {
                id: Number(id),
            }
        });
    }

    async updatePost(id: string, post: Posts): Promise<Posts>{
        return this.prisma.post.update({
            where: {
                id: Number(id),
            },
            data: {
                ...post
            },
        })
    }
}
