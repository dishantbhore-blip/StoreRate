import api from "./api";
import type { ApiResponse, Store } from "../types";

export async function getStores(): Promise<{ success: boolean; stores: Store[] }> {
  return (await api.get("/stores")).data;
}
export async function getStoreById(id: number): Promise<{ success: boolean; store: Store }> {
  return (await api.get(`/stores/${id}`)).data;
}
export async function getMyStores(): Promise<{ success: boolean; stores: Store[] }> {
  return (await api.get("/stores/mine")).data;
}
export type StorePayload = Pick<Store, "name" | "email" | "address"> & { owner_id: number };
export async function createStore(payload: StorePayload): Promise<ApiResponse> { return (await api.post("/stores", payload)).data; }
export async function updateStore(id: number, payload: StorePayload): Promise<ApiResponse> { return (await api.put(`/stores/${id}`, payload)).data; }
export async function deleteStore(id: number): Promise<ApiResponse> { return (await api.delete(`/stores/${id}`)).data; }
