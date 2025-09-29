import { apiService } from './api';

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  priceMin: number;
  priceMax: number;
  duration?: number;
  photos?: string[];
  isActive: boolean;
  createdAt: string;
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
      skills?: string[];
    };
  };
}

export interface SearchServicesParams {
  q?: string;
  category?: string;
  lat?: number;
  lng?: number;
  radius?: number;
  page?: number;
  perPage?: number;
}

export interface SearchServicesResponse {
  services: Service[];
  pagination: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateServiceData {
  title: string;
  description: string;
  category: string;
  priceMin: number;
  priceMax: number;
  duration?: number;
  photos?: string[];
}

export interface UpdateServiceData extends Partial<CreateServiceData> {}

class ServicesService {
  async searchServices(params: SearchServicesParams = {}): Promise<SearchServicesResponse> {
    const response = await apiService.get<SearchServicesResponse>('/api/v1/services', { params });
    return response.data;
  }

  async getService(id: string): Promise<Service> {
    const response = await apiService.get<Service>(`/api/v1/services/${id}`);
    return response.data;
  }

  async getMyServices(): Promise<Service[]> {
    const response = await apiService.get<Service[]>('/api/v1/services/my-services');
    return response.data;
  }

  async createService(data: CreateServiceData): Promise<Service> {
    const response = await apiService.post<Service>('/api/v1/services', data);
    return response.data;
  }

  async updateService(id: string, data: UpdateServiceData): Promise<Service> {
    const response = await apiService.patch<Service>(`/api/v1/services/${id}`, data);
    return response.data;
  }

  async deleteService(id: string): Promise<void> {
    await apiService.delete(`/api/v1/services/${id}`);
  }

  async getCategories(): Promise<string[]> {
    // This would typically come from a dedicated endpoint
    // For now, return a static list
    return [
      'Plumbing',
      'Electrical',
      'Cleaning',
      'Gardening',
      'Painting',
      'Carpentry',
      'HVAC',
      'Security',
      'IT Support',
      'Tutoring',
    ];
  }
}

export const servicesService = new ServicesService();
export default servicesService;

