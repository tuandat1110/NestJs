import { Body, Controller, Post, UseGuards, ValidationPipe } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { UserDto } from "src/dto/user.dto";
import { AuthGuard } from "@nestjs/passport";
import { Request } from '@nestjs/common';

@Controller('auth')
export class AuthController{
    constructor(private authService: AuthService) {}

    @UseGuards(AuthGuard('local'))
    @Post('/login')
    login(@Request() req) {
        return this.authService.login(req.user);
    }
    // async login(@Body(new ValidationPipe()) body: LoginDto){
    //     return await this.authService.login(body.email, body.password);
    // }

    @Post('/register')
    async register(@Body(new ValidationPipe()) body: UserDto){
        return await this.authService.register(body);
    }

}
