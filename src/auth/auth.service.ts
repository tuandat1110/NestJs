import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from 'bcrypt';
import { UserDto } from "src/dto/user.dto";
import { UserService } from 'src/users/user.service';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private userService: UserService,
    ) {}

     // Validate user cho LocalStrategy
    async validateUser(username: string, password: string): Promise<any> {
        // 1. Lấy user từ DB theo username
        const user = await this.userService.findByUsername(username);
        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        // 2. So sánh password gửi lên với password hash trong DB
        const passwordValid = await bcrypt.compare(password, user.password);
        if (!passwordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // 3. Trả về user info (thường loại bỏ password)
        const { password: pwd, ...result } = user;
        return result;
    }

    login(user: any) {
        const payload = { sub:user.id, email: user.email, role: user.role };
        console.log(payload);
        return {
            accessToken: this.jwtService.sign(payload),
            user: {
                ...user,
            }
        }
    }

    async getAllUser(): Promise<any> {
        return this.userService.getAllUser();
    }
    // async login(email: string, password: string) {
    //     const user = await this.prisma.user.findUnique({
    //         where: {
    //             email: email,
    //         }
    //     });
    //     if(!user) {
    //         throw new UnauthorizedException('User not found');
    //     }
    //     const isMatch = await bcrypt.compare(password, user.password);
    //     if(!isMatch) throw new UnauthorizedException('Wrong password');

    //     const payload = {sub: user.id, email: user.email}
    //     return {
    //         accessToken: this.jwtService.sign(payload),
    //         user,
    //     }
    // }

    async register(body: UserDto) {
        return this.userService.createUser(body);
    }
}