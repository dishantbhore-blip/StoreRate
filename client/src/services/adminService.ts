import api from "./api";
import type { Rating, User } from "../types";
export async function getAdminOverview(): Promise<{ success: boolean; totals: { users: number; stores: number; ratings: number; averageRating: number } }> { return (await api.get("/admin/overview")).data; }
export async function getUsers(): Promise<{ success: boolean; users: User[] }> { return (await api.get("/admin/users")).data; }
export async function getAdminRatings(): Promise<{ success: boolean; ratings: Rating[] }> { return (await api.get("/admin/ratings")).data; }
