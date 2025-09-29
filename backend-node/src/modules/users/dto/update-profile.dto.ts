import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsObject } from 'class-validator';

export class UpdateProfileDto {
  @ApiProperty({ example: 'Experienced service provider', required: false })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiProperty({ 
    example: { lat: 48.8566, lng: 2.3522, city: 'Paris' }, 
    required: false 
  })
  @IsOptional()
  @IsObject()
  location?: {
    lat: number;
    lng: number;
    city: string;
  };

  @ApiProperty({ example: ['Plumbing', 'Electrical'], required: false })
  @IsOptional()
  skills?: string[];
}