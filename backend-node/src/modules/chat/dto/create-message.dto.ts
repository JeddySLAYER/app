import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsArray, IsObject } from 'class-validator';

export class CreateMessageDto {
  @ApiProperty({ example: 'Hello, when can you start the work?' })
  @IsString()
  body: string;

  @ApiProperty({ 
    example: [
      { url: 'https://example.com/file1.jpg', filename: 'file1.jpg', size: 1024 }
    ], 
    required: false 
  })
  @IsOptional()
  @IsArray()
  @IsObject({ each: true })
  attachments?: Array<{
    url: string;
    filename: string;
    size: number;
  }>;
}