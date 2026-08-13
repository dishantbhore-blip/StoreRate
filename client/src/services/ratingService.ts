import api from "./api";
import type { ApiResponse, Rating, RatingSummary } from "../types";
export async function getStoreRatings(storeId: number): Promise<{ success: boolean; ratings: Rating[] }> { return (await api.get(`/ratings/store/${storeId}`)).data; }
export async function getStoreRatingSummary(storeId: number): Promise<RatingSummary & { success: boolean }> { return (await api.get(`/ratings/store/${storeId}/summary`)).data; }
export async function getMyRatings(): Promise<{ success: boolean; ratings: Rating[] }> { return (await api.get("/ratings/mine")).data; }
export async function createRating(store_id: number, rating: number): Promise<ApiResponse> { return (await api.post("/ratings", { store_id, rating })).data; }
export async function updateRating(id: number, rating: number): Promise<ApiResponse> { return (await api.put(`/ratings/${id}`, { rating })).data; }
export async function deleteRating(id: number): Promise<ApiResponse> { return (await api.delete(`/ratings/${id}`)).data; }
