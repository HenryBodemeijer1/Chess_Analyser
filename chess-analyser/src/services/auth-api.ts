import { http } from "./http";

const AUTH_API = `${import.meta.env.VITE_AUTH_API}/auth`;

interface AuthResponse {
  token: string;
}

interface MessageResponse {
  message: string;
}

interface MeResponse {
  message: string;
  user: {
    id: number;
    name: string;
    email: string;
    iat: number;
    exp: number;
  };
}

export function registerUser(name: string, email: string, password: string) {
  return http<MessageResponse>(`${AUTH_API}/register`, {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}

export function loginUser(email: string, password: string) {
  return http<AuthResponse>(`${AUTH_API}/login`, {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function getMe() {
  return http<MeResponse>(`${AUTH_API}/me`);
}

export function updateProfile(name: string) {
  return http<MessageResponse>(`${AUTH_API}/profile`, {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });
}

export function updatePassword(
  currentPassword: string,
  newPassword: string
) {
  return http<MessageResponse>(`${AUTH_API}/password`, {
    method: "PATCH",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}
