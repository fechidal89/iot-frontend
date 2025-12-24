import axios from 'axios';
import type {
  Site,
  Office,
  Booking,
  CreateBookingDto,
  ErrorResponseDto,
  PaginatedBookings,
} from '../types/dto';

// Axios instance for endpoints
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'x-api-key': import.meta.env.VITE_API_KEY,
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const errorData: ErrorResponseDto = error.response?.data;
      if (errorData) {
        if (Array.isArray(errorData.message)) {
          throw new Error(errorData.message.join(', '));
        }
        throw new Error(errorData.message);
      }
    }
    throw error;
  }
);

// Sites
export const getSites = async (): Promise<Site[]> => {
  const response = await apiClient.get('/sites');
  return response.data;
};

export async function getSite(id: string): Promise<Site> {
  const response = await apiClient.get(`/sites/${id}`);
  return response.data;
}

export async function createSite(site: { name: string; location: { type: string; coordinates: [number, number] } }) {
  const response = await apiClient.post('/sites', site);
  return response.data;
}

// Offices
export const getOffices = async (): Promise<Office[]> => {
  const response = await apiClient.get('/offices');
  return response.data;
};

export const getOfficeById = async (id: string): Promise<Office> => {
  const response = await apiClient.get(`/offices/${id}`);
  return response.data;
};

export async function createOffice(dto: {
  name: string;
  capacity: number;
  reference?: string;
  description?: string;
  siteId: string;
}) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/offices`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_API_KEY,
    },
    body: JSON.stringify(dto),
  });
  if (!res.ok) {
    throw new Error('Failed to create office');
  }
  return res.json();
}

// Bookings
export const getBookings = async (page: number, limit: number): Promise<PaginatedBookings> => {
  const response = await apiClient.get('/bookings', {
    params: { page, limit },
  });
  return response.data;
};

export const createBooking = async (booking: CreateBookingDto): Promise<Booking> => {
  const response = await apiClient.post('/bookings', booking);
  return response.data;
};

export const deleteBooking = async (id: string): Promise<void> => {
  await apiClient.delete(`/bookings/${id}`);
};
