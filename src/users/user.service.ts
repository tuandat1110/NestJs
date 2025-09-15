import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserDto } from 'src/dto/user.dto';
import { User } from "src/model/user.model";
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService){}

    async findByUsername(username: string): Promise<any> {
        return this.prisma.user.findFirst({
            where: {email: username}
        });
    }

    async validateUser(email: string) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: email
            }
        });
        if(user){
            return false;
        }
        return true;
    }

    async createUser(userDto: UserDto): Promise<User> {
        //step 1: checking email has been existed in db
        const check  = await this.validateUser(userDto.email);
        if(check === true) {
            //step 2: hash password and store to db
            const hashedPassword = await bcrypt.hash(userDto.password, 10);
            return this.prisma.user.create({
                data: {
                    ...userDto,
                    password: hashedPassword,
        },
            });
        }else{
            throw new UnauthorizedException('Invalid credentials');
        }
        
    }

    async getAllUser(): Promise<User[]> {
        return this.prisma.user.findMany();
    }

    async getUser(id: string): Promise<User> {
        return this.prisma.user.findUnique({
            where: {
                id: Number(id),
            },
        });
    }

    async updateUser(userDto: UserDto,id: string){
        return this.prisma.user.update({
            data: {
                ...userDto,
            },
            where: {
                id: Number(id),
            },
        });
    }

    async deleteUser(id: string) {
        return this.prisma.user.delete({
            where: {
                id: Number(id),
            },
        });
    }

    // async queryUser(userQueryDto: UserQueryDto): Promise<User[]> {
    //     const {id, name ,email, password} = userQueryDto;
    //     return this.prisma.user.findMany({
    //         where: {
    //             ...(id && {id}),
    //             ...(name && {name}),
    //             ...(email && {email}),
    //             ...(password && {password}),
    //         },
    //     });
    // }
}