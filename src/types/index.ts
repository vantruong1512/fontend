// Status types
export type StatusShowtime = "SCHEDULED" | "ONGOING" | "FINISHED" | "CANCELED";
export type StatusBooking = "PAID" | "PENDING" | "CANCELED";
export type UserRole = "ADMIN" | "STAFF" | "USER";

// Core entities
export interface Showtime {
  id: string;
  movieId: string;
  movieTitle: string;
  posterUrl?: string;
  cinemaId: string;
  cinemaName: string;
  roomId: string;
  roomName: string;
  startTime: string;
  endTime: string;
  price: number;
  status: StatusShowtime;
}

export interface Movie {
  id: string;
  title: string;
  duration: number;
  rating: string;
  posterUrl?: string;
  genres: string[];
  description?: string;
}

export interface Booking {
  id: string;
  userName: string;
  showtimeId: string;
  movieTitle: string;
  seats: string[];
  totalPrice: number;
  status: StatusBooking;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Room {
  id: string;
  name: string;
  rows: number;
  cols: number;
}

export interface Cinema {
  id: string;
  name: string;
  address: string;
  logoUrl?: string;
  rooms: Room[];
}

export interface SalesPoint {
  date: string;
  revenue: number;
  tickets: number;
}

// API Response types
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface KPIResponse {
  revenue: number;
  tickets: number;
  avgPrice: number;
}

export interface SalesResponse {
  points: SalesPoint[];
}

// Form types
export interface ShowtimeForm {
  movieId: string;
  cinemaId: string;
  roomId: string;
  startTime: string;
  endTime: string;
  price: number;
  status: StatusShowtime;
}

export interface MovieForm {
  title: string;
  duration: number;
  rating: string;
  genres: string[];
  posterUrl?: string;
  description?: string;
}

export interface CinemaForm {
  name: string;
  address: string;
  logoUrl?: string;
}

export interface RoomForm {
  cinemaId: string;
  name: string;
  rows: number;
  cols: number;
}