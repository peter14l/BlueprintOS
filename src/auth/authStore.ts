import { create } from "zustand";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarInitials: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
}

const MOCK_USER: UserProfile = {
  id: "usr_dev_01",
  name: "Alex Vance",
  email: "alex@blueprintos.dev",
  role: "Lead Systems Architect",
  avatarInitials: "AV",
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: async (email: string) => {
    // Simulated authentication delay
    await new Promise((resolve) => setTimeout(resolve, 350));
    set({
      isAuthenticated: true,
      user: {
        ...MOCK_USER,
        email: email || MOCK_USER.email,
      },
    });
    return true;
  },
  logout: () => {
    set({ isAuthenticated: false, user: null });
  },
}));
