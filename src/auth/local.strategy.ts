import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "./auth.service";
import { UnauthorizedException } from "@nestjs/common";

export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: AuthService) {
        super(); // mặc định username/password
    }

    async validate(username: string, password: string) {
        const user = await this.authService.validateUser(username, password);
        if(!user) {
            throw new UnauthorizedException("Invalid!");
        }
        return user; //se gan vao req.user (k can lam thu cong nhu middleware nua)
    }
}