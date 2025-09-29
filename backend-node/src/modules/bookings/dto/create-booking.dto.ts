import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsDateString, IsNumber, Min } from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({ example: 'service-id-123' })
  @IsString()
  serviceId: string;

  @ApiProperty({ example: 'I need this service urgently', required: false })
  @IsOptional()
  @IsString()
  clientMessage?: string;

  @ApiProperty({ example: '2024-01-15T10:00:00Z', required: false })
  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @ApiProperty({ example: 150, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  priceProposition?: number;
}