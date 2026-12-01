"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import { api } from "./api-client";
import type { KategoriAnggota, User } from "./types";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

type RegisterData = {
  name: string;
  username: string;
  inviteCode: string;
  golongan: KategoriAnggota;
  gudep?: string;
} & ({ password: string; google?: never } | { google: true; password?: never });

type ProfileUpdates = Partial<Pick<User, "name" | "gudep" | "bio">> & { golongan?: KategoriAnggota | "" };

interface AuthContextValue extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<string>;
  resetPassword: (username: string, recoveryCode: string, password: string) => Promise<string>;
  logout: () => Promise<void>;
  updateUser: (updates: ProfileUpdates) => Promise<User>;
  refreshUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, isLoading: true, error: null });
  const userVersion = useRef(0);
  const refreshId = useRef(0);

  const setUser = useCallback((user: User | null) => {
    userVersion.current++;
    setState({ user, isLoading: false, error: null });
  }, []);

  const loadSession = useCallback(async (signal?: AbortSignal) => {
    const version = userVersion.current;
    const id = ++refreshId.current;
    const isCurrent = () => !signal?.aborted && version === userVersion.current && id === refreshId.current;

    try {
      const { user } = await api<{ user: User | null }>("/api/auth/session", { signal });
      if (isCurrent()) setState({ user, isLoading: false, error: null });
      return user;
    } catch (error) {
      if (isCurrent()) {
        const message = error instanceof Error ? error.message : "Sesi akun tidak dapat dimuat";
        setState((prev) => ({ ...prev, isLoading: false, error: message }));
      }
      throw error;
    }
  }, []);

  useEffect(() => {
    try {
      // Remove credentials left by the old browser-only demo. They are never sent to the API.
      localStorage.removeItem("pramuka_auth");
      localStorage.removeItem("pramuka_users");
    } catch {
      // Storage can be unavailable; the server session still works.
    }
    const controller = new AbortController();
    // Schedule the fetch after effect setup so a discarded Strict Mode mount does not start it.
    void Promise.resolve().then(() => {
      if (!controller.signal.aborted) return loadSession(controller.signal);
    }).catch(() => {
      // The context exposes session errors to guards.
    });
    return () => controller.abort();
  }, [loadSession]);

  const refreshUser = useCallback(() => loadSession(), [loadSession]);

  const login = useCallback(async (username: string, password: string) => {
    const { user } = await api<{ user: User }>("/api/auth/login", {
      method: "POST",
      data: { username, password },
    });
    setUser(user);
  }, [setUser]);

  const register = useCallback(async (data: RegisterData) => {
    const { user, recoveryCode } = await api<{ user: User; recoveryCode: string }>("/api/auth/register", {
      method: "POST",
      data,
    });
    setUser(user);
    return recoveryCode;
  }, [setUser]);

  const resetPassword = useCallback(async (username: string, recoveryCode: string, password: string) => {
    const result = await api<{ recoveryCode: string }>("/api/auth/reset-password", {
      method: "POST",
      data: { username, recoveryCode, password },
    });
    return result.recoveryCode;
  }, []);

  const updateUser = useCallback(async (data: ProfileUpdates) => {
    const version = userVersion.current;
    const { user } = await api<{ user: User }>("/api/auth/profile", { method: "PATCH", data });
    if (userVersion.current === version) setUser(user);
    return user;
  }, [setUser]);

  const logout = useCallback(async () => {
    await api<{ ok: true }>("/api/auth/logout", { method: "POST" });
    setUser(null);
  }, [setUser]);

  return (
    <AuthContext.Provider value={{ ...state, login, register, resetPassword, logout, updateUser, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
