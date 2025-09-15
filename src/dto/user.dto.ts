import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class UserDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsEmail()
    @IsNotEmpty()
    email: string; 
    
    @IsString()
    @MinLength(8, {message: 'The least length of password is 8 !'})
    password: string;
    createAt: Date;
    role: string;
}