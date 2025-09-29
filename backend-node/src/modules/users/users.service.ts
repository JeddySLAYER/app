import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        services: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto) {
    const { bio, location, skills } = updateProfileDto;

    return this.prisma.profile.upsert({
      where: { userId },
      update: {
        bio,
        location,
        skills,
      },
      create: {
        userId,
        bio,
        location,
        skills,
      },
    });
  }

  async getProviderProfile(providerId: string) {
    const provider = await this.prisma.user.findUnique({
      where: { 
        id: providerId,
        role: 'PROVIDER',
      },
      include: {
        profile: true,
        services: {
          where: { isActive: true },
        },
        reviews: {
          include: {
            reviewer: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!provider) {
      throw new NotFoundException('Provider not found');
    }

    return provider;
  }
}