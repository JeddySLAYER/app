import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async create(createNotificationDto: CreateNotificationDto) {
    return this.prisma.notification.create({
      data: createNotificationDto,
    });
  }

  async findAll(userId: string, page = 1, perPage = 10) {
    const skip = (page - 1) * perPage;

    const [notifications, total] = await Promise.all([
      this.prisma.notification.findMany({
        where: { userId },
        skip,
        take: perPage,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.notification.count({ where: { userId } }),
    ]);

    return {
      notifications,
      pagination: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  async markAsRead(notificationId: string, userId: string) {
    return this.prisma.notification.update({
      where: { 
        id: notificationId,
        userId, // Ensure user can only update their own notifications
      },
      data: { readAt: new Date() },
    });
  }

  async markAllAsRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { 
        userId,
        readAt: null,
      },
      data: { readAt: new Date() },
    });
  }

  async getUnreadCount(userId: string) {
    return this.prisma.notification.count({
      where: { 
        userId,
        readAt: null,
      },
    });
  }

  async delete(notificationId: string, userId: string) {
    return this.prisma.notification.delete({
      where: { 
        id: notificationId,
        userId, // Ensure user can only delete their own notifications
      },
    });
  }

  // Helper method to create booking-related notifications
  async createBookingNotification(
    userId: string,
    type: 'BOOKING_REQUESTED' | 'BOOKING_ACCEPTED' | 'BOOKING_DECLINED' | 'BOOKING_COMPLETED',
    bookingId: string,
    title: string,
    message: string,
  ) {
    return this.create({
      userId,
      type,
      title,
      message,
      data: { bookingId },
    });
  }

  // Helper method to create payment-related notifications
  async createPaymentNotification(
    userId: string,
    type: 'PAYMENT_INITIATED' | 'PAYMENT_COMPLETED' | 'PAYMENT_FAILED',
    transactionId: string,
    title: string,
    message: string,
  ) {
    return this.create({
      userId,
      type,
      title,
      message,
      data: { transactionId },
    });
  }
}

