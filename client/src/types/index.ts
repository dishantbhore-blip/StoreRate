export type Role = "USER" | "OWNER" | "ADMIN";

export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  role: Role;
  created_at?: string;
}

export interface Store {
  id: number;
  name: string;
  email: string;
  address: string;
  owner_id: number | null;
  owner_name: string | null;
  owner_email: string | null;
  created_at: string;
  averageRating?: number;
  totalRatings?: number;
}

export interface Rating {
  id: number;
  user_id: number;
  store_id: number;
  rating: number;
  created_at: string;
  updated_at?: string;
  user_name?: string;
  store_name?: string;
  store_address?: string;
}

export interface RatingSummary {
  storeId: number;
  totalRatings: number;
  averageRating: number;
  distribution?: Record<number, number>;
}

export interface ApiResponse {
  success: boolean;
  message?: string;
}

export interface AuthResponse extends ApiResponse {
  token: string;
  user: User;
}
