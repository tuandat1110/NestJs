import { Injectable } from "@nestjs/common";
import { UserDto } from "src/dto/user.dto";
import { User } from "src/model/user.model";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService){}

    async createUser(userDto: UserDto): Promise<User> {
        return this.prisma.user.create({
            data: {
                ...userDto,
            },
        });
    }

    async getAllUser(): Promise<User[]> {
        return this.prisma.user.findMany();
    }
}