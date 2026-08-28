import { apiRequest } from "./client";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthOrganization {
  id: string;
  name: string;
  slug: string;
  email: string;
  website?: string | null;
  description?: string | null;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  organization: AuthOrganization | null;
}

export async function register(
  data: RegisterData & { organizationName: string }
): Promise<AuthResponse> {
  if (data.password.length < 8 || !/[A-Z]/.test(data.password) ||
      !/[a-z]/.test(data.password) || !/\d/.test(data.password)) {
    throw new Error("Password must be at least 8 characters and include uppercase, lowercase, and a number");
  }
  return apiRequest<AuthResponse>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
}


export async function login(
  data: LoginData
): Promise<AuthResponse> {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) || !data.password) {
    throw new Error("Enter a valid email and password");
  }
  return apiRequest<AuthResponse>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
}

export interface CurrentUserResponse {
  id: string;
  name: string;
  email: string;
  organization: AuthOrganization | null;
}

export async function getCurrentUser(): Promise<CurrentUserResponse> {
  return apiRequest<CurrentUserResponse>("/auth/me");
}

export async function logout(): Promise<void> {
  await apiRequest<void>("/auth/logout", { method: "POST" });
}