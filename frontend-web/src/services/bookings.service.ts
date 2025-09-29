import { apiService } from './api';

export interface Booking {
  id: string;
  serviceId: string;
  clientId: string;
  providerId: string;
  status: 'REQUESTED' | 'ACCEPTED' | 'DECLINED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  scheduledAt?: string;
  priceAgreed?: number;
  clientMessage?: string;
  createdAt: string;
  service: {
    id: string;
    title: string;
    description: string;
    category: string;
    priceMin: number;
    priceMax: number;
    provider: {
      id: string;
      name: string;
      profile?: {
        bio?: string;
        avatarUrl?: string;
        location?: {
          lat: number;
          lng: number;
          city: string;
        };
        verified: boolean;
      };
    };
  };
  client: {
    id: string;
    name: string;
    profile?: {
      bio?: string;
      avatarUrl?: string;
    };
  };
  provider: {
    id: string;
    name: string;
    profile?: {
      bio?: string;
      avatarUrl?: string;
    };
  };
  messages?: Message[];
}

export interface Message {
  id: string;
  bookingId: string;
  senderId: string;
  receiverId: string;
  type: 'TEXT' | 'IMAGE' | 'FILE';
  body?: string;
  attachments?: Array<{
    url: string;
    filename: string;
    size: number;
  }>;
  readAt?: string;
  createdAt: string;
  sender: {
    id: string;
    name: string;
  };
}

export interface CreateBookingData {
  serviceId: string;
  clientMessage?: string;
  scheduledAt?: string;
  priceProposition?: number;
}

export interface CreateMessageData {
  body: string;
  attachments?: Array<{
    url: string;
    filename: string;
    size: number;
  }>;
}

class BookingsService {
  async getBookings(): Promise<Booking[]> {
    const response = await apiService.get<Booking[]>('/api/v1/bookings');
    return response.data;
  }

  async getBooking(id: string): Promise<Booking> {
    const response = await apiService.get<Booking>(`/api/v1/bookings/${id}`);
    return response.data;
  }

  async createBooking(data: CreateBookingData): Promise<Booking> {
    const response = await apiService.post<Booking>('/api/v1/bookings', data);
    return response.data;
  }

  async acceptBooking(id: string): Promise<Booking> {
    const response = await apiService.put<Booking>(`/api/v1/bookings/${id}/accept`);
    return response.data;
  }

  async declineBooking(id: string): Promise<Booking> {
    const response = await apiService.put<Booking>(`/api/v1/bookings/${id}/decline`);
    return response.data;
  }

  async completeBooking(id: string): Promise<Booking> {
    const response = await apiService.put<Booking>(`/api/v1/bookings/${id}/complete`);
    return response.data;
  }

  async getMessages(bookingId: string): Promise<Message[]> {
    const response = await apiService.get<Message[]>(`/api/v1/bookings/${bookingId}/messages`);
    return response.data;
  }

  async sendMessage(bookingId: string, data: CreateMessageData): Promise<Message> {
    const response = await apiService.post<Message>(`/api/v1/bookings/${bookingId}/messages`, data);
    return response.data;
  }
}

export const bookingsService = new BookingsService();
export default bookingsService;

