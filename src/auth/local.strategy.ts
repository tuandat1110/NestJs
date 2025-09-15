import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "./auth.service";
import { Injectable, UnauthorizedException } from "@nestjs/common";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authService: AuthService) {
        super({
            usernameField: 'email',
            passwordField: 'password',
        });
        // mặc định username/password
    }

    async validate(username: string, password: string) {
        console.log(username);
        console.log(password);
        const user = await this.authService.validateUser(username, password);
        if(!user) {
            throw new UnauthorizedException("Invalid!");
        }
        //console.log(user);
        return user; //se gan vao req.user (k can lam thu cong nhu middleware nua)
    }
}