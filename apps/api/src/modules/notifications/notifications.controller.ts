import { Request, Response } from "express";
import { ApiResponse } from "@/common/utils/ApiResponse";
import * as service from "@/modules/notifications/notifications.service";
import { NotificationType } from "@prisma/client";

/**
 * Lists user notifications with pagination, status filter, category filter, and search.
 */
export async function list(req: Request, res: Response) {
  const statusParam = req.query.status as string | undefined;
  const unreadParam = req.query.unread;

  let status: "all" | "unread" | "read" = "all";
  if (statusParam === "unread" || unreadParam === "true") {
    status = "unread";
  } else if (statusParam === "read") {
    status = "read";
  }

  const type = req.query.type as NotificationType | undefined;
  const search = req.query.search as string | undefined;
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

  const data = await service.listNotifications(req.user!.sub, {
    status,
    type,
    search,
    page,
    limit,
  });

  return ApiResponse.success(res, data, "Notifications fetched successfully");
}

/**
 * Returns comprehensive statistics (total, unread, read, by type).
 */
export async function stats(req: Request, res: Response) {
  const data = await service.getNotificationStats(req.user!.sub);
  return ApiResponse.success(res, data, "Notification statistics fetched");
}

/**
 * Marks a single notification as read.
 */
export async function markRead(req: Request, res: Response) {
  const result = await service.markAsRead(req.user!.sub, req.params.id);
  return ApiResponse.success(res, result, "Notification marked as read");
}

/**
 * Marks multiple selected notifications as read.
 */
export async function markBulkRead(req: Request, res: Response) {
  const ids: string[] = req.body.ids || [];
  const result = await service.markBulkAsRead(req.user!.sub, ids);
  return ApiResponse.success(res, result, `${result.updated} notifications marked as read`);
}

/**
 * Marks all notifications for current user as read.
 */
export async function markAllRead(req: Request, res: Response) {
  const result = await service.markAllAsRead(req.user!.sub);
  return ApiResponse.success(res, result, "All notifications marked as read");
}

/**
 * Deletes a single notification.
 */
export async function remove(req: Request, res: Response) {
  const result = await service.deleteNotification(req.user!.sub, req.params.id);
  return ApiResponse.success(res, result, "Notification deleted");
}

/**
 * Deletes multiple selected notifications.
 */
export async function removeBulk(req: Request, res: Response) {
  const ids: string[] = req.body.ids || [];
  const result = await service.deleteBulkNotifications(req.user!.sub, ids);
  return ApiResponse.success(res, result, `${result.deleted} notifications deleted`);
}

/**
 * Clears all read notifications for current user.
 */
export async function clearRead(req: Request, res: Response) {
  const result = await service.clearAllRead(req.user!.sub);
  return ApiResponse.success(res, result, "Read notifications history cleared");
}

/**
 * Admin action: triggers annual retention cleanup (clears notifications older than 6 months).
 */
export async function triggerCleanup(_req: Request, res: Response) {
  const result = await service.runAnnualNotificationCleanup();
  return ApiResponse.success(res, result, "Annual retention cleanup completed successfully");
}

/**
 * Admin action: inspects cleanup policy and statistics.
 */
export async function getCleanupInfo(_req: Request, res: Response) {
  const result = await service.getCleanupPolicyInfo();
  return ApiResponse.success(res, result, "Retention policy info fetched");
}
