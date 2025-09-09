import { Injectable } from '@nestjs/common';
import { ProfileDto } from 'src/dto/profile.dto';
import { Profile } from 'src/model/profile.model';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProfileService {
    constructor(private readonly prisma: PrismaService){}
    async createProfile(profileDto: ProfileDto): Promise<Profile> {
        return this.prisma.profile.create({
            data: {
                ...profileDto,
            },
        });
    }

    async getAllProfile(): Promise<Profile[]> {
        return this.prisma.profile.findMany();
    }

    async updateProfile(id: string, profile: ProfileDto): Promise<Profile> {
        return this.prisma.profile.update({
            where: {
                id: Number(id),
            },
            data: {
                ...profile
            },
        });
    }

    async deleteProfile(id: string): Promise<Profile> {
        return this.prisma.profile.delete({
            where: {
                id: Number(id),
            }
        });
    }
}
