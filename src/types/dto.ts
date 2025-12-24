export interface Site {
  id: string;
  name: string;
  location?: {
    type: 'Point';
    coordinates: [number, number];
  };
}

export interface Office {
  id: string;
  name: string;
  reference?: string;
  capacity: number;
  description?: string;
  site: Site;
}

export interface Booking {
  id: string;
  office: Office;
  email: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
}

export interface CreateBookingDto {
  office: {
    id: string;
  };
  email: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
}

export interface ErrorResponseDto {
  message: string | string[];
  error: string;
  statusCode: number;
}

export interface PaginatedBookings {
  items: Booking[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: {
    first: string;
    previous: string;
    next: string;
    last: string;
  };
}

export interface SiteDto {
  id: string;
  name: string;
  location?: {
    type: string;
    coordinates: [number, number];
  };
}

export interface OfficeDto {
  id: string;
  name: string;
  capacity: number;
  reference?: string;
  description?: string;
  site: SiteDto;
}
