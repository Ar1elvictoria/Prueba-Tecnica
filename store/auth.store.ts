import { create } from "zustand";
import Cookies from "js-cookie";

interface AuthState {
  token: string | null;
  user: { email: string; role: "admin" | "user" } | null;
  isAuthenticated: boolean;
  login: (token: string, email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: Cookies.get("accessToken") || null, // Accede desde la cookies
  user: null,
  isAuthenticated: !!Cookies.get("accessToken"),

  login: (token: string, email: string) => {
    // Guardamos la cookie con el nombre de accesToken
    Cookies.set("accessToken", token, { expires: 1 }); // 1 día

    // Simulamos el rol
    const role = email.startsWith("george") ? "admin" : "user"; //

    set({
      token,
      isAuthenticated: true,
      user: { email, role },
    });
  },

  logout: () => {
    Cookies.remove("accessToken");
    set({ token: null, isAuthenticated: false, user: null });
  },
}));
