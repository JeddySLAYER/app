import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getAllUsers(page = 1, perPage = 10) {
    const skip = (page - 1) * perPage;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          phone: true,
          isActive: true,
          createdAt: true,
          profile: {
            select: {
              bio: true,
              verified: true,
            },
          },
        },
        skip,
        take: perPage,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count(),
    ]);

    return {
      users,
      pagination: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  async banUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: { isActive: false },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
      },
    });
  }

  async unbanUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: { isActive: true },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
      },
    });
  }

  async getStats() {
    const [
      totalUsers,
      totalProviders,
      totalClients,
      totalServices,
      totalBookings,
      totalTransactions,
      activeUsers,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.user.count({ where: { role: 'PROVIDER' } }),
      this.prisma.user.count({ where: { role: 'CLIENT' } }),
      this.prisma.service.count({ where: { isActive: true } }),
      this.prisma.booking.count(),
      this.prisma.transaction.count(),
      this.prisma.user.count({ where: { isActive: true } }),
    ]);

    const recentBookings = await this.prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        service: {
          select: {
            title: true,
          },
        },
        client: {
          select: {
            name: true,
          },
        },
        provider: {
          select: {
            name: true,
          },
        },
      },
    });

    const revenue = await this.prisma.transaction.aggregate({
      where: { status: 'COMPLETED' },
      _sum: {
        amount: true,
        platformFee: true,
      },
    });

    return {
      users: {
        total: totalUsers,
        providers: totalProviders,
        clients: totalClients,
        active: activeUsers,
      },
      services: {
        total: totalServices,
      },
      bookings: {
        total: totalBookings,
        recent: recentBookings,
      },
      transactions: {
        total: totalTransactions,
        revenue: revenue._sum.amount || 0,
        platformFee: revenue._sum.platformFee || 0,
      },
    };
  }
}