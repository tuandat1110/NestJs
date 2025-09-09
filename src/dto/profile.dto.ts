import { IsNotEmpty } from "class-validator";

export class ProfileDto{
    @IsNotEmpty()
    userId: number;
    bio?: string;
    avatar?: string;
}