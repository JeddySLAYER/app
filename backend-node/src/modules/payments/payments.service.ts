import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../config/prisma.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async initiatePayment(bookingId: string, initiatePaymentDto: InitiatePaymentDto) {
    const { method } = initiatePaymentDto;

    // Get booking details
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        service: true,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.status !== 'ACCEPTED') {
      throw new BadRequestException('Booking must be accepted before payment');
    }

    // Calculate fees
    const amount = booking.priceAgreed || booking.service.priceMin;
    const platformFee = amount * 0.1; // 10% platform fee
    const providerFee = amount - platformFee;

    // Create transaction
    const transaction = await this.prisma.transaction.create({
      data: {
        bookingId,
        amount,
        providerFee,
        platformFee,
        status: 'PENDING',
        externalRef: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      },
    });

    // For MVP, simulate payment processing
    if (method === 'MOBILE_MONEY') {
      // Simulate mobile money payment
      return this.simulateMobileMoneyPayment(transaction);
    } else if (method === 'WALLET') {
      // Simulate wallet payment
      return this.simulateWalletPayment(transaction);
    }

    throw new BadRequestException('Unsupported payment method');
  }

  private async simulateMobileMoneyPayment(transaction: any) {
    // Simulate mobile money payment processing
    setTimeout(async () => {
      await this.prisma.transaction.update({
        where: { id: transaction.id },
        data: { status: 'COMPLETED' },
      });
    }, 2000);

    return {
      transactionId: transaction.id,
      status: 'PENDING',
      message: 'Payment initiated. Please complete on your mobile device.',
      externalRef: transaction.externalRef,
    };
  }

  private async simulateWalletPayment(transaction: any) {
    // Simulate wallet payment processing
    setTimeout(async () => {
      await this.prisma.transaction.update({
        where: { id: transaction.id },
        data: { status: 'COMPLETED' },
      });
    }, 1000);

    return {
      transactionId: transaction.id,
      status: 'PENDING',
      message: 'Payment processing...',
      externalRef: transaction.externalRef,
    };
  }

  async handleWebhook(webhookData: any, signature: string) {
    // Verify webhook signature
    if (!this.verifyWebhookSignature(webhookData, signature)) {
      throw new BadRequestException('Invalid webhook signature');
    }

    const { transactionId, status, externalRef } = webhookData;

    // Update transaction status
    await this.prisma.transaction.update({
      where: { externalRef },
      data: { status: status.toUpperCase() },
    });

    return { success: true };
  }

  private verifyWebhookSignature(data: any, signature: string): boolean {
    // In production, implement proper signature verification
    const expectedSignature = process.env.PAYMENT_WEBHOOK_SECRET;
    return signature === expectedSignature;
  }

  async getTransactionStatus(transactionId: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id: transactionId },
      include: {
        booking: {
          include: {
            service: true,
            client: {
              select: {
                id: true,
                name: true,
              },
            },
            provider: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }
}