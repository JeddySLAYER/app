import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum } from 'class-validator';

export class InitiatePaymentDto {
  @ApiProperty({ example: 'booking-id-123' })
  @IsString()
  bookingId: string;

  @ApiProperty({ example: 'MOBILE_MONEY', enum: ['MOBILE_MONEY', 'WALLET'] })
  @IsEnum(['MOBILE_MONEY', 'WALLET'])
  method: 'MOBILE_MONEY' | 'WALLET';
}