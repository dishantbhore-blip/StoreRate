import api from "./api";
import type { ApiResponse, AuthResponse } from "../types";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  address: string;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", { email, password });
  return response.data;
}

export async function register(payload: RegisterPayload): Promise<ApiResponse> {
  const response = await api.post<ApiResponse>("/auth/register", payload);
  return response.data;
}
