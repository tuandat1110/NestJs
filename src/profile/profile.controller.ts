import { Body, Controller, Delete, Get, Param, Post, Put, ValidationPipe } from '@nestjs/common';
import { ResponseData } from 'src/global/globalClass';
import { Profile } from 'src/model/profile.model';
import { ProfileService } from './profile.service';
import { HttpMessage } from 'src/global/globalEnum';
import { ProfileDto } from 'src/dto/profile.dto';

@Controller('profiles')
export class ProfileController {
    constructor(private readonly profileServie: ProfileService){}

    @Post()
    async createProfile(@Body(new ValidationPipe())profileDto: ProfileDto): Promise<ResponseData<Profile>> {
        try{
            const rs = await this.profileServie.createProfile(profileDto);
            return new ResponseData<Profile>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            console.error('Error creating profile:', error); 
            return new ResponseData<Profile>(null,404, HttpMessage.ERROR);
        }
    }

    @Get()
    async getAllProfile(): Promise<ResponseData<Profile[]>> {
        try{
            const rs = await this.profileServie.getAllProfile();
            return new ResponseData<Profile[]>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            console.error('Error creating profile:', error); 
            return new ResponseData<Profile[]>(null,404, HttpMessage.ERROR);
        }
    }

    @Put('/:id')
    async updateProfile(@Param('id')id: string,@Body(new ValidationPipe()) profile: ProfileDto): Promise<ResponseData<Profile>> {
        try{
            const rs = await this.profileServie.updateProfile(id,profile);
            return new ResponseData<Profile>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            console.error('Error creating profile:', error); 
            return new ResponseData<Profile>(null,404, HttpMessage.ERROR);
        }
    }

    @Delete('/:id')
    async deleteProfile(@Param('id') id: string): Promise<ResponseData<Profile>> {
        try{
            const rs = await this.profileServie.deleteProfile(id);
            return new ResponseData<Profile>(rs,200, HttpMessage.SUCCESS);
        }catch(error){
            console.error('Error creating profile:', error); 
            return new ResponseData<Profile>(null,404, HttpMessage.ERROR);
        }     
    }
}
