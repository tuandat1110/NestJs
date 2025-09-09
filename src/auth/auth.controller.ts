import { Body, Controller, Post, ValidationPipe } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "src/dto/login.dto";
import { ResponseData } from "src/global/globalClass";
import { UserDto } from "src/dto/user.dto";

@Controller('auth')
export class AuthController{
    constructor(private authService: AuthService) {}

    @Post('/login')
    async login(@Body(new ValidationPipe()) body: LoginDto){
        return await this.authService.login(body.email, body.password);
    }

    @Post('/register')
    async register(@Body(new ValidationPipe()) body: UserDto){
        return await this.authService.register(body);
    }

}