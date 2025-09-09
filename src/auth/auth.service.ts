import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "src/prisma/prisma.service";
import * as bcrypt from 'bcrypt';
import { access } from "fs";
import { UserDto } from "src/dto/user.dto";
import { UserService } from 'src/users/user.service';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private userService: UserService,
    ) {}

    async login(email: string, password: string) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: email,
            }
        });
        if(!user) {
            throw new UnauthorizedException('User not found');
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) throw new UnauthorizedException('Wrong password');

        const payload = {sub: user.id, email: user.email}
        return {
            accessToken: this.jwtService.sign(payload),
            user,
        }
    }

    async register(body: UserDto) {
        return this.userService.createUser(body);
    }
}