import { Body, Controller, Get, HttpStatus, Post, ValidationPipe } from "@nestjs/common";
import { UserDto } from "src/dto/user.dto";
import { User } from "src/model/user.model";
import { UserService } from "./user.service";
import { ResponseData } from "src/global/globalClass";
import { HttpMessage } from "src/global/globalEnum";

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService){}

    @Get()
    async getAllUser(): Promise<ResponseData<User[]>> {
        try{
            const rs = await this.userService.getAllUser();
            return new ResponseData<User[]>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<User[]>(null,404,HttpMessage.ERROR);
        }
    }

    @Post()
    async createUser(@Body(new ValidationPipe()) userDto: UserDto): Promise<ResponseData<User>> {
        try{
            const rs = await this.userService.createUser(userDto);
            return new ResponseData<User>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<User>(null,404, HttpMessage.ERROR);
        }
    }
};