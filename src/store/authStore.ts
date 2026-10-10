import { create } from "zustand";

export interface UserAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  phone: string;
  shippingAddress: UserAddress;
  memberSince: string;
  loyaltyTier: "RECRUIT" | "OPERATIVE" | "ELITE ARCHITECT";
  points: number;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; phone?: string; shippingAddress?: Partial<UserAddress> }) => Promise<{ success: boolean; error?: string }>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: true,
  error: null,

  clearError: () => set({ error: null }),

  checkAuth: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await fetch("/api/auth/me", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      });

      if (res.ok) {
        const data = await res.json();
        set({ user: data.user, isLoading: false });
      } else {
        set({ user: null, isLoading: false });
      }
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  login: async (email, password) => {
    try {
      set({ isLoading: true, error: null });
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        set({ isLoading: false, error: data.error || "Login failed" });
        return { success: false, error: data.error || "Login failed" };
      }

      set({ user: data.user, token: data.token, isLoading: false, error: null });
      return { success: true };
    } catch {
      const err = "Network failure connecting to auth server.";
      set({ isLoading: false, error: err });
      return { success: false, error: err };
    }
  },

  register: async (name, email, password, phone) => {
    try {
      set({ isLoading: true, error: null });
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone }),
      });

      const data = await res.json();
      if (!res.ok) {
        set({ isLoading: false, error: data.error || "Registration failed" });
        return { success: false, error: data.error || "Registration failed" };
      }

      set({ user: data.user, token: data.token, isLoading: false, error: null });
      return { success: true };
    } catch {
      const err = "Network failure connecting to auth server.";
      set({ isLoading: false, error: err });
      return { success: false, error: err };
    }
  },

  logout: async () => {
    try {
      set({ isLoading: true });
      await fetch("/api/auth/logout", { method: "POST" });
      set({ user: null, token: null, isLoading: false, error: null });
    } catch {
      set({ user: null, token: null, isLoading: false, error: null });
    }
  },

  updateProfile: async (data) => {
    try {
      set({ isLoading: true, error: null });
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = await res.json();
      if (!res.ok) {
        set({ isLoading: false, error: resData.error || "Update failed" });
        return { success: false, error: resData.error || "Update failed" };
      }

      set({ user: resData.user, isLoading: false, error: null });
      return { success: true };
    } catch {
      const err = "Network failure updating profile.";
      set({ isLoading: false, error: err });
      return { success: false, error: err };
    }
  },
}));
