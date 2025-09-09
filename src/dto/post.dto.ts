import { IsNotEmpty, IsNumber } from "class-validator";

export class PostDto {
    @IsNotEmpty()
    title: string;
    content?: string;
    @IsNumber()
    userId?: number;
}