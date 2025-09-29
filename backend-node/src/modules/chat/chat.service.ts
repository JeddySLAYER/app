import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async createMessage(bookingId: string, senderId: string, createMessageDto: CreateMessageDto) {
    const { body, attachments } = createMessageDto;

    // Verify booking exists and user has access
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.clientId !== senderId && booking.providerId !== senderId) {
      throw new ForbiddenException('Access denied to this booking');
    }

    const receiverId = booking.clientId === senderId ? booking.providerId : booking.clientId;

    return this.prisma.message.create({
      data: {
        bookingId,
        senderId,
        receiverId,
        body,
        attachments,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async getMessages(bookingId: string, userId: string) {
    // Verify booking exists and user has access
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.clientId !== userId && booking.providerId !== userId) {
      throw new ForbiddenException('Access denied to this booking');
    }

    return this.prisma.message.findMany({
      where: { bookingId },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async markAsRead(bookingId: string, userId: string) {
    // Verify booking exists and user has access
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.clientId !== userId && booking.providerId !== userId) {
      throw new ForbiddenException('Access denied to this booking');
    }

    // Mark all messages as read for this user
    await this.prisma.message.updateMany({
      where: {
        bookingId,
        receiverId: userId,
        readAt: null,
      },
      data: {
        readAt: new Date(),
      },
    });
  }
}