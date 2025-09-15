import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from "src/users/user.module";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./jwt.strategy";
import { LocalStrategy } from "./local.strategy";
@Module({
    imports: [
        UsersModule,
        PassportModule,
        JwtModule.register({
            secret: process.env.SECRET_KEY,  // 🔑 để .env
            signOptions: { expiresIn: '1h' }, // Token hết hạn sau 1h
        }),
    ],
    providers: [AuthService, JwtStrategy, LocalStrategy],
    controllers: [AuthController],
    exports: [AuthService, JwtStrategy, LocalStrategy, JwtModule],
})

export class AuthModule{};