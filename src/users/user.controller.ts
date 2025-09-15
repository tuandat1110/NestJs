import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards, ValidationPipe } from "@nestjs/common";
import { UserDto } from "src/dto/user.dto";
import { User } from "src/model/user.model";
import { UserService } from "./user.service";
import { ResponseData } from "src/global/globalClass";
import { HttpMessage } from "src/global/globalEnum";
import { AuthGuard } from "@nestjs/passport";
import { RolesGuard } from "src/common/guards/roles.guard";
import { Roles } from "src/common/decorators/roles.decorator";
@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService){}

    @Roles('user')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Get()
    async getAllUser(): Promise<ResponseData<User[]>> {
        try{
            const rs = await this.userService.getAllUser();
            return new ResponseData<User[]>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<User[]>(null,404,HttpMessage.ERROR);
        }
    }

    // @Get()
    // async queryUser(@Query() userQueryDto: UserQueryDto): Promise<ResponseData<User[]>> {
    //     try{
    //         const rs = await this.userService.queryUser(userQueryDto);
    //         return new ResponseData<User[]>(rs,200,HttpMessage.SUCCESS);
    //     }catch(error){
    //         return new ResponseData<User[]>(null,404,HttpMessage.ERROR);
    //     }
    // }

    @Get('/:id')
    async getUser(@Param('id') id: string): Promise<ResponseData<User>> {
        try{
            const rs = await this.userService.getUser(id);
            return new ResponseData<User>(rs,200,HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<User>(null,404,HttpMessage.ERROR);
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

    @Put('/:id')
    async updateUser(@Body(new ValidationPipe()) userDto: UserDto,@Param('id') id: string): Promise<ResponseData<User>> {
        try{
            const rs = await this.userService.updateUser(userDto,id);
            return new ResponseData<User>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            return new ResponseData<User>(null,404, HttpMessage.ERROR);
        }
    }

    @Delete('/:id')
    async deleteUser(@Param('id') id:string): Promise<ResponseData<User>> {
        try{
            const rs = await this.userService.deleteUser(id);
            return new ResponseData<User>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            console.log("Error: "+ error);
            return new ResponseData<User>(null,404, HttpMessage.ERROR);
        }
    }
};