import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';

export class CreateNotificationDto {
  @ApiProperty({ example: 'user-id-123' })
  @IsString()
  userId: string;

  @ApiProperty({ 
    example: 'BOOKING_REQUESTED',
    enum: [
      'BOOKING_REQUESTED',
      'BOOKING_ACCEPTED', 
      'BOOKING_DECLINED',
      'BOOKING_COMPLETED',
      'PAYMENT_INITIATED',
      'PAYMENT_COMPLETED',
      'PAYMENT_FAILED',
      'MESSAGE_RECEIVED',
      'REVIEW_RECEIVED',
      'SYSTEM_ANNOUNCEMENT'
    ]
  })
  @IsEnum([
    'BOOKING_REQUESTED',
    'BOOKING_ACCEPTED', 
    'BOOKING_DECLINED',
    'BOOKING_COMPLETED',
    'PAYMENT_INITIATED',
    'PAYMENT_COMPLETED',
    'PAYMENT_FAILED',
    'MESSAGE_RECEIVED',
    'REVIEW_RECEIVED',
    'SYSTEM_ANNOUNCEMENT'
  ])
  type: string;

  @ApiProperty({ example: 'New Booking Request' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'You have received a new booking request for plumbing services.' })
  @IsString()
  message: string;

  @ApiProperty({ 
    example: { bookingId: 'booking-123', serviceTitle: 'Plumbing Service' },
    required: false 
  })
  @IsOptional()
  @IsObject()
  data?: any;
}

