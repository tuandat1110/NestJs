import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Request } from "express";

interface IUser {
  email: string;
  role: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.SECRET_KEY,
      passReqToCallback: true,   // 👈 Bật option này
    });
  }

  validate(req: Request, payload: IUser) {
    const token = req.headers.authorization?.replace("Bearer ", "");
    console.log("Raw JWT:", token);
    console.log("Decoded payload:", payload);
    return { email: payload.email, role: payload.role };
  }
}
