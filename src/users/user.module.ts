import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { JwtModule } from "@nestjs/jwt";

@Module({
    imports: [
        JwtModule.register({
            secret: process.env.SECRET_KEY,  // 🔑 để .env
            signOptions: { expiresIn: '1h' }, // Token hết hạn sau 1h
        }),
    ],
    controllers: [UserController],
    providers: [UserService],
    exports: [UserService]
})

export class UsersModule {}