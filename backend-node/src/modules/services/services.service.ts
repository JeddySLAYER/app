import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { SearchServicesDto } from './dto/search-services.dto';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  async create(providerId: string, createServiceDto: CreateServiceDto) {
    return this.prisma.service.create({
      data: {
        ...createServiceDto,
        providerId,
      },
      include: {
        provider: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
    });
  }

  async findAll(searchDto: SearchServicesDto) {
    const { q, category, lat, lng, radius, page = 1, perPage = 10 } = searchDto;
    const skip = (page - 1) * perPage;

    const where: any = {
      isActive: true,
    };

    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (category) {
      where.category = category;
    }

    const [services, total] = await Promise.all([
      this.prisma.service.findMany({
        where,
        include: {
          provider: {
            select: {
              id: true,
              name: true,
              profile: true,
            },
          },
        },
        skip,
        take: perPage,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.service.count({ where }),
    ]);

    return {
      services,
      pagination: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  async findOne(id: string) {
    const service = await this.prisma.service.findUnique({
      where: { id },
      include: {
        provider: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    return service;
  }

  async update(id: string, providerId: string, updateServiceDto: UpdateServiceDto) {
    const service = await this.prisma.service.findUnique({
      where: { id },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    if (service.providerId !== providerId) {
      throw new ForbiddenException('You can only update your own services');
    }

    return this.prisma.service.update({
      where: { id },
      data: updateServiceDto,
      include: {
        provider: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
    });
  }

  async remove(id: string, providerId: string) {
    const service = await this.prisma.service.findUnique({
      where: { id },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    if (service.providerId !== providerId) {
      throw new ForbiddenException('You can only delete your own services');
    }

    return this.prisma.service.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async findByProvider(providerId: string) {
    return this.prisma.service.findMany({
      where: {
        providerId,
        isActive: true,
      },
      include: {
        provider: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}