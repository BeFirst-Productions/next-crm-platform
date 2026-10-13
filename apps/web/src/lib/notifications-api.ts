import { apiClient } from "@/lib/api-client";
import type {
  NotificationStatsDto,
  NotificationListResponseDto,
  NotificationCleanupResultDto,
  NotificationCleanupPolicyDto,
  NotificationType,
} from "@next-digital-crm/shared-types";

export interface FetchNotificationsParams {
  status?: "all" | "unread" | "read";
  type?: NotificationType | string;
  search?: string;
  page?: number;
  limit?: number;
}

/**
 * Fetch paginated notifications with filters
 */
export async function fetchNotifications(
  params: FetchNotificationsParams = {},
): Promise<NotificationListResponseDto> {
  const query = new URLSearchParams();

  if (params.status && params.status !== "all") {
    query.set("status", params.status);
  }
  if (params.type && params.type !== "ALL") {
    query.set("type", params.type);
  }
  if (params.search && params.search.trim()) {
    query.set("search", params.search.trim());
  }
  if (params.page) {
    query.set("page", params.page.toString());
  }
  if (params.limit) {
    query.set("limit", params.limit.toString());
  }

  const endpoint = `/notifications${query.toString() ? `?${query.toString()}` : ""}`;
  const response = await apiClient<NotificationListResponseDto>(endpoint, {
    method: "GET",
  });
  return response.data;
}

/**
 * Fetch notification aggregated statistics (total, unread, read, by type)
 */
export async function fetchNotificationStats(): Promise<NotificationStatsDto> {
  const response = await apiClient<NotificationStatsDto>("/notifications/stats", {
    method: "GET",
  });
  return response.data;
}

/**
 * Mark a single notification as read
 */
export async function markNotificationAsRead(id: string): Promise<{ updated: number }> {
  const response = await apiClient<{ updated: number }>(`/notifications/${id}/read`, {
    method: "PATCH",
  });
  return response.data;
}

/**
 * Mark multiple selected notifications as read
 */
export async function markBulkNotificationsAsRead(ids: string[]): Promise<{ updated: number }> {
  const response = await apiClient<{ updated: number }>("/notifications/bulk-read", {
    method: "PATCH",
    body: { ids },
  });
  return response.data;
}

/**
 * Mark all unread notifications as read
 */
export async function markAllNotificationsAsRead(): Promise<{ updated: number }> {
  const response = await apiClient<{ updated: number }>("/notifications/read-all", {
    method: "PATCH",
  });
  return response.data;
}

/**
 * Delete a single notification
 */
export async function deleteNotification(id: string): Promise<{ deleted: number }> {
  const response = await apiClient<{ deleted: number }>(`/notifications/${id}`, {
    method: "DELETE",
  });
  return response.data;
}

/**
 * Delete multiple selected notifications
 */
export async function deleteBulkNotifications(ids: string[]): Promise<{ deleted: number }> {
  const response = await apiClient<{ deleted: number }>("/notifications/bulk-delete", {
    method: "POST",
    body: { ids },
  });
  return response.data;
}

/**
 * Clear all read notifications history
 */
export async function clearReadNotifications(): Promise<{ deleted: number }> {
  const response = await apiClient<{ deleted: number }>("/notifications/clear-read", {
    method: "DELETE",
  });
  return response.data;
}

/**
 * Fetch automated retention cleanup policy and statistics
 */
export async function fetchCleanupInfo(): Promise<NotificationCleanupPolicyDto> {
  const response = await apiClient<NotificationCleanupPolicyDto>(
    "/notifications/admin/cleanup-info",
    {
      method: "GET",
    },
  );
  return response.data;
}

/**
 * Manually trigger annual retention cleanup (Admin action)
 */
export async function runNotificationCleanup(): Promise<NotificationCleanupResultDto> {
  const response = await apiClient<NotificationCleanupResultDto>(
    "/notifications/admin/cleanup",
    {
      method: "POST",
    },
  );
  return response.data;
}
