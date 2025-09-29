import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createReviewDto: CreateReviewDto) {
    const { bookingId, rating, comment } = createReviewDto;

    // Verify booking exists and user has access
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        client: true,
        provider: true,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.clientId !== userId) {
      throw new ForbiddenException('Only the client can review this booking');
    }

    if (booking.status !== 'COMPLETED') {
      throw new BadRequestException('Can only review completed bookings');
    }

    // Check if review already exists
    const existingReview = await this.prisma.review.findUnique({
      where: { bookingId },
    });

    if (existingReview) {
      throw new BadRequestException('Review already exists for this booking');
    }

    return this.prisma.review.create({
      data: {
        bookingId,
        reviewerId: userId,
        providerId: booking.providerId,
        rating,
        comment,
      },
      include: {
        reviewer: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
        booking: {
          include: {
            service: {
              select: {
                title: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll(providerId?: string, page = 1, perPage = 10) {
    const skip = (page - 1) * perPage;
    const where = providerId ? { providerId } : {};

    const [reviews, total] = await Promise.all([
      this.prisma.review.findMany({
        where,
        include: {
          reviewer: {
            select: {
              id: true,
              name: true,
              profile: true,
            },
          },
          booking: {
            include: {
              service: {
                select: {
                  title: true,
                },
              },
            },
          },
        },
        skip,
        take: perPage,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.review.count({ where }),
    ]);

    return {
      reviews,
      pagination: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  async findOne(id: string) {
    const review = await this.prisma.review.findUnique({
      where: { id },
      include: {
        reviewer: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
        booking: {
          include: {
            service: {
              select: {
                title: true,
              },
            },
          },
        },
      },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    return review;
  }

  async update(id: string, userId: string, updateReviewDto: UpdateReviewDto) {
    const review = await this.prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.reviewerId !== userId) {
      throw new ForbiddenException('You can only update your own reviews');
    }

    return this.prisma.review.update({
      where: { id },
      data: updateReviewDto,
      include: {
        reviewer: {
          select: {
            id: true,
            name: true,
            profile: true,
          },
        },
        booking: {
          include: {
            service: {
              select: {
                title: true,
              },
            },
          },
        },
      },
    });
  }

  async remove(id: string, userId: string) {
    const review = await this.prisma.review.findUnique({
      where: { id },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.reviewerId !== userId) {
      throw new ForbiddenException('You can only delete your own reviews');
    }

    return this.prisma.review.delete({
      where: { id },
    });
  }

  async getProviderStats(providerId: string) {
    const [reviews, averageRating, totalReviews] = await Promise.all([
      this.prisma.review.findMany({
        where: { providerId },
        select: {
          rating: true,
          comment: true,
          createdAt: true,
          reviewer: {
            select: {
              name: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      this.prisma.review.aggregate({
        where: { providerId },
        _avg: { rating: true },
      }),
      this.prisma.review.count({
        where: { providerId },
      }),
    ]);

    return {
      reviews,
      averageRating: averageRating._avg.rating || 0,
      totalReviews,
      ratingDistribution: {
        5: await this.prisma.review.count({ where: { providerId, rating: 5 } }),
        4: await this.prisma.review.count({ where: { providerId, rating: 4 } }),
        3: await this.prisma.review.count({ where: { providerId, rating: 3 } }),
        2: await this.prisma.review.count({ where: { providerId, rating: 2 } }),
        1: await this.prisma.review.count({ where: { providerId, rating: 1 } }),
      },
    };
  }
}

