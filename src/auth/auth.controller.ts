import { Body, Controller, Get, Post, UseGuards, ValidationPipe } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { UserDto } from "src/dto/user.dto";
import { AuthGuard } from "@nestjs/passport";
import { Request } from '@nestjs/common';
import { RolesGuard } from "src/common/guards/roles.guard";
import { Roles } from "src/common/decorators/roles.decorator";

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

    @UseGuards(AuthGuard('jwt'))
    @Roles('user')
    @Get()
    async getAllUser(): Promise<any> {
        return await this.authService.getAllUser();
    }
}
