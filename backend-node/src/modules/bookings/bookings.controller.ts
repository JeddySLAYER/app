import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Put, 
  UseGuards, 
  Request 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';

@ApiTags('Bookings')
@Controller('api/v1/bookings')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new booking' })
  @ApiResponse({ status: 201, description: 'Booking created successfully' })
  async create(@Request() req, @Body() createBookingDto: CreateBookingDto) {
    return this.bookingsService.create(req.user.id, createBookingDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get user bookings' })
  @ApiResponse({ status: 200, description: 'Bookings retrieved successfully' })
  async findAll(@Request() req) {
    return this.bookingsService.findAll(req.user.id, req.user.role);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  @ApiResponse({ status: 200, description: 'Booking retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Booking not found' })
  async findOne(@Param('id') id: string, @Request() req) {
    return this.bookingsService.findOne(id, req.user.id, req.user.role);
  }

  @Put(':id/accept')
  @UseGuards(RolesGuard)
  @Roles('PROVIDER')
  @ApiOperation({ summary: 'Accept booking (Provider only)' })
  @ApiResponse({ status: 200, description: 'Booking accepted successfully' })
  async accept(@Param('id') id: string, @Request() req) {
    return this.bookingsService.accept(id, req.user.id);
  }

  @Put(':id/decline')
  @UseGuards(RolesGuard)
  @Roles('PROVIDER')
  @ApiOperation({ summary: 'Decline booking (Provider only)' })
  @ApiResponse({ status: 200, description: 'Booking declined successfully' })
  async decline(@Param('id') id: string, @Request() req) {
    return this.bookingsService.decline(id, req.user.id);
  }

  @Put(':id/complete')
  @UseGuards(RolesGuard)
  @Roles('PROVIDER')
  @ApiOperation({ summary: 'Complete booking (Provider only)' })
  @ApiResponse({ status: 200, description: 'Booking completed successfully' })
  async complete(@Param('id') id: string, @Request() req) {
    return this.bookingsService.complete(id, req.user.id);
  }
}