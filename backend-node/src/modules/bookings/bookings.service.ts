import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(clientId: string, createBookingDto: CreateBookingDto) {
    const { serviceId, clientMessage, scheduledAt, priceProposition } = createBookingDto;

    // Get service and provider
    const service = await this.prisma.service.findUnique({
      where: { id: serviceId },
      include: { provider: true },
    });

    if (!service) {
      throw new NotFoundException('Service not found');
    }

    if (service.providerId === clientId) {
      throw new BadRequestException('You cannot book your own service');
    }

    return this.prisma.booking.create({
      data: {
        serviceId,
        clientId,
        providerId: service.providerId,
        clientMessage,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        priceAgreed: priceProposition,
      },
      include: {
        service: {
          include: {
            provider: {
              select: {
                id: true,
                name: true,
                profile: true,
              },
            },
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
    });
  }

  async findAll(userId: string, userRole: string) {
    const where: any = {};

    if (userRole === 'CLIENT') {
      where.clientId = userId;
    } else if (userRole === 'PROVIDER') {
      where.providerId = userId;
    }

    return this.prisma.booking.findMany({
      where,
      include: {
        service: {
          include: {
            provider: {
              select: {
                id: true,
                name: true,
                profile: true,
              },
            },
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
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

  async findOne(id: string, userId: string, userRole: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: {
        service: {
          include: {
            provider: {
              select: {
                id: true,
                name: true,
                profile: true,
              },
            },
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
        provider: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
        messages: {
          include: {
            sender: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    // Check if user has access to this booking
    if (userRole === 'CLIENT' && booking.clientId !== userId) {
      throw new ForbiddenException('Access denied');
    }
    if (userRole === 'PROVIDER' && booking.providerId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return booking;
  }

  async accept(id: string, providerId: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.providerId !== providerId) {
      throw new ForbiddenException('You can only accept your own bookings');
    }

    if (booking.status !== 'REQUESTED') {
      throw new BadRequestException('Booking is not in requested status');
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: 'ACCEPTED' },
      include: {
        service: true,
        client: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
      },
    });
  }

  async decline(id: string, providerId: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.providerId !== providerId) {
      throw new ForbiddenException('You can only decline your own bookings');
    }

    if (booking.status !== 'REQUESTED') {
      throw new BadRequestException('Booking is not in requested status');
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: 'DECLINED' },
    });
  }

  async complete(id: string, providerId: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.providerId !== providerId) {
      throw new ForbiddenException('You can only complete your own bookings');
    }

    if (booking.status !== 'ACCEPTED') {
      throw new BadRequestException('Booking must be accepted to be completed');
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: 'COMPLETED' },
    });
  }
}