import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsArray, Min, Max } from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({ example: 'Plumbing Services' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Professional plumbing services for your home' })
  @IsString()
  description: string;

  @ApiProperty({ example: 'Plumbing' })
  @IsString()
  category: string;

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(0)
  priceMin: number;

  @ApiProperty({ example: 200 })
  @IsNumber()
  @Min(0)
  priceMax: number;

  @ApiProperty({ example: 120, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  duration?: number;

  @ApiProperty({ example: ['photo1.jpg', 'photo2.jpg'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  photos?: string[];
}