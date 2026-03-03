import { api, type ApiResponse } from "./client";
import type { AuthResponse, User } from "@/types";

export const authApi = {
    login: (data: { email: string; password: string }) =>
        api.post<ApiResponse<AuthResponse>>("/auth/login", data),

    register: (data: {
        name: string;
        email: string;
        password: string;
        password_confirmation: string;
        role?: string;
        phone?: string;
    }) => api.post<ApiResponse<AuthResponse>>("/auth/register", data),

    logout: () => api.post<ApiResponse<null>>("/auth/logout"),

    me: () => api.get<ApiResponse<User>>("/auth/me"),

    forgotPassword: (data: { email: string }) =>
        api.post<ApiResponse<null>>("/auth/forgot-password", data),

    resetPassword: (data: {
        email: string;
        token: string;
        password: string;
        password_confirmation: string;
    }) => api.post<ApiResponse<null>>("/auth/reset-password", data),
};
