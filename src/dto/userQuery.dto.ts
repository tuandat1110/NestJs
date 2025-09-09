import { IsEmail, IsNotEmpty, IsNumber, IsString, MinLength } from "class-validator";

export class UserQueryDto {
    id?: number;
    name?: string;
    email?: string; 
    password?: string;
}