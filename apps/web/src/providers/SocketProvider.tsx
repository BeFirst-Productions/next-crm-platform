"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { useAuthStore } from "@/stores/auth.store";
import { useToast } from "@/hooks/useToast";
import { fetchNotificationStats } from "@/lib/notifications-api";
import type { NotificationDto } from "@next-digital-crm/shared-types";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  unreadCount: number;
  notifications: NotificationDto[];
  clearUnreadCount: () => void;
  setUnreadCount: React.Dispatch<React.SetStateAction<number>>;
  refreshUnreadCount: () => Promise<void>;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
  unreadCount: 0,
  notifications: [],
  clearUnreadCount: () => {},
  setUnreadCount: () => {},
  refreshUnreadCount: async () => {},
});

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const { accessToken, isAuthenticated, setAccessToken, clearAuth } = useAuthStore();
  const toast = useToast();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState<NotificationDto[]>([]);

  // Function to refresh unread count from database
  const refreshUnreadCount = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const stats = await fetchNotificationStats();
      setUnreadCount(stats.unread);
    } catch {
      // Ignore background refresh failure
    }
  }, [isAuthenticated]);

  // Initial stats fetch on authentication
  useEffect(() => {
    if (isAuthenticated) {
      void refreshUnreadCount();
    } else {
      setUnreadCount(0);
      setNotifications([]);
    }
  }, [isAuthenticated, refreshUnreadCount]);

  useEffect(() => {
    if (!isAuthenticated || !accessToken) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
      }
      return;
    }

    const socketUrl = process.env.NEXT_PUBLIC_API_URL
      ? process.env.NEXT_PUBLIC_API_URL.replace("/api/v1", "")
      : "http://localhost:4000";

    const socketInstance = io(socketUrl, {
      path: "/socket.io",
      auth: { token: accessToken },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
    });

    socketInstance.on("connect", () => {
      setIsConnected(true);
    });

    socketInstance.on("disconnect", () => {
      setIsConnected(false);
    });

    // Handle token expiration during socket connection
    socketInstance.on("connect_error", async (err) => {
      if (err.message === "TOKEN_EXPIRED") {
        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";
          const res = await fetch(`${apiUrl}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          });

          if (res.ok) {
            const data = await res.json();
            const newToken = data?.data?.accessToken;
            if (newToken) {
              setAccessToken(newToken);
              socketInstance.auth = { token: newToken };
              socketInstance.connect();
              return;
            }
          }
        } catch {
          // If refresh fails, log out
          clearAuth();
        }
      }
      setIsConnected(false);
    });

    // Real-Time Notification Listener
    socketInstance.on("notification:new", (newNotif: NotificationDto) => {
      setNotifications((prev) => [newNotif, ...prev]);
      setUnreadCount((prev) => prev + 1);

      // Trigger Toast notification
      toast.info(newNotif.title, newNotif.message);

      // Dispatch global window event for pages to update live
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("crm:notification-received", { detail: newNotif }));
      }
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [isAuthenticated, accessToken, clearAuth, setAccessToken, toast]);

  const clearUnreadCount = useCallback(() => setUnreadCount(0), []);

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        unreadCount,
        notifications,
        clearUnreadCount,
        setUnreadCount,
        refreshUnreadCount,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}
