import { prisma } from "@/lib/prisma";
import { logger } from "@/config/logger";
import { NotificationType } from "@prisma/client";
import { emitToRole, emitToUser } from "@/common/socket/socket.server";
import { BadRequestError, ForbiddenError, NotFoundError } from "@/common/errors/AppError";
import type {
  NotificationDto,
  NotificationStatsDto,
  NotificationListResponseDto,
  NotificationCleanupResultDto,
  NotificationCleanupPolicyDto,
} from "./notifications.types";

export interface NotifyInput {
  userId?: string;
  targetRole?: string;
  type: NotificationType;
  title: string;
  message: string;
  referenceType?: string | null;
  referenceId?: string | null;
}

export interface ListNotificationsOptions {
  status?: "all" | "unread" | "read";
  type?: NotificationType;
  search?: string;
  page?: number;
  limit?: number;
}

/**
 * Creates in-app notification DB row(s) and broadcasts real-time Socket event.
 */
export async function createNotificationAndEmit(input: NotifyInput): Promise<void> {
  try {
    if (input.userId) {
      // 1. Single target user
      const created = await prisma.notification.create({
        data: {
          userId: input.userId,
          type: input.type,
          title: input.title,
          message: input.message,
          referenceType: input.referenceType ?? null,
          referenceId: input.referenceId ?? null,
        },
      });

      // Real-time emit to targeted user socket room
      emitToUser(input.userId, "notification:new", {
        ...created,
        createdAt: created.createdAt.toISOString(),
      });
    } else if (input.targetRole) {
      // 2. Target role (e.g. SUPER_ADMIN) — create notification for all users holding this role
      const users = await prisma.user.findMany({
        where: { role: input.targetRole as never, status: "ACTIVE" },
        select: { id: true },
      });

      if (users.length > 0) {
        const rows = users.map((u) => ({
          userId: u.id,
          type: input.type,
          title: input.title,
          message: input.message,
          referenceType: input.referenceType ?? null,
          referenceId: input.referenceId ?? null,
        }));

        await prisma.notification.createMany({ data: rows });

        // Real-time emit to role socket room (e.g. role:SUPER_ADMIN)
        emitToRole(input.targetRole, "notification:new", {
          type: input.type,
          title: input.title,
          message: input.message,
          referenceType: input.referenceType ?? null,
          referenceId: input.referenceId ?? null,
          createdAt: new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    logger.warn({ err, input }, "Failed to process notification and emit socket event");
  }
}

/**
 * Lists notifications with pagination, status filter (all/unread/read), type filter, and search.
 */
export async function listNotifications(
  userId: string,
  options: ListNotificationsOptions = {},
): Promise<NotificationListResponseDto> {
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.min(Math.max(1, options.limit ?? 20), 100);
  const skip = (page - 1) * limit;

  // Build where clause
  const where: Record<string, unknown> = { userId };

  if (options.status === "unread") {
    where.isRead = false;
  } else if (options.status === "read") {
    where.isRead = true;
  }

  if (options.type) {
    where.type = options.type;
  }

  if (options.search && options.search.trim()) {
    const q = options.search.trim();
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { message: { contains: q, mode: "insensitive" } },
    ];
  }

  const [rawItems, total, unreadCount] = await Promise.all([
    prisma.notification.findMany({
      where: where as never,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.notification.count({ where: where as never }),
    prisma.notification.count({ where: { userId, isRead: false } }),
  ]);

  const items: NotificationDto[] = rawItems.map((item) => ({
    id: item.id,
    userId: item.userId,
    type: item.type as NotificationType,
    title: item.title,
    message: item.message,
    referenceType: item.referenceType,
    referenceId: item.referenceId,
    isRead: item.isRead,
    createdAt: item.createdAt.toISOString(),
  }));

  const totalPages = Math.ceil(total / limit) || 1;

  return {
    items,
    total,
    unreadCount,
    page,
    limit,
    totalPages,
  };
}

/**
 * Returns comprehensive notification statistics for a user.
 */
export async function getNotificationStats(userId: string): Promise<NotificationStatsDto> {
  const [total, unread, groupedByType] = await Promise.all([
    prisma.notification.count({ where: { userId } }),
    prisma.notification.count({ where: { userId, isRead: false } }),
    prisma.notification.groupBy({
      by: ["type"],
      where: { userId },
      _count: { _all: true },
    }),
  ]);

  const byType: Record<string, number> = {};
  for (const group of groupedByType) {
    byType[group.type] = group._count._all;
  }

  return {
    total,
    unread,
    read: Math.max(0, total - unread),
    byType,
  };
}

/**
 * Marks a single notification as read.
 */
export async function markAsRead(userId: string, id: string): Promise<{ updated: number }> {
  const result = await prisma.notification.updateMany({
    where: { id, userId },
    data: { isRead: true },
  });
  return { updated: result.count };
}

/**
 * Marks multiple selected notifications as read.
 */
export async function markBulkAsRead(userId: string, ids: string[]): Promise<{ updated: number }> {
  if (!ids || ids.length === 0) {
    return { updated: 0 };
  }
  const result = await prisma.notification.updateMany({
    where: { id: { in: ids }, userId },
    data: { isRead: true },
  });
  return { updated: result.count };
}

/**
 * Marks all unread notifications for a user as read.
 */
export async function markAllAsRead(userId: string): Promise<{ updated: number }> {
  const result = await prisma.notification.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true },
  });
  return { updated: result.count };
}

/**
 * Deletes a single notification with existence and ownership validation.
 */
export async function deleteNotification(userId: string, id: string): Promise<{ deleted: number }> {
  const existing = await prisma.notification.findUnique({
    where: { id },
    select: { id: true, userId: true },
  });

  if (!existing) {
    throw new NotFoundError("Notification not found");
  }

  if (existing.userId !== userId) {
    throw new ForbiddenError("Cannot delete notification belonging to another user");
  }

  const result = await prisma.notification.deleteMany({
    where: { id, userId },
  });
  return { deleted: result.count };
}

/**
 * Deletes multiple selected notifications with array validation.
 */
export async function deleteBulkNotifications(
  userId: string,
  ids: string[],
): Promise<{ deleted: number }> {
  if (!ids || !Array.isArray(ids) || ids.length === 0) {
    throw new BadRequestError("At least one notification ID must be selected for deletion");
  }

  const validIds = ids.filter((id) => typeof id === "string" && id.trim().length > 0);
  if (validIds.length === 0) {
    throw new BadRequestError("No valid notification IDs provided");
  }

  const result = await prisma.notification.deleteMany({
    where: { id: { in: validIds }, userId },
  });

  return { deleted: result.count };
}

/**
 * Deletes all read notifications for a user (history cleanup).
 */
export async function clearAllRead(userId: string): Promise<{ deleted: number }> {
  const result = await prisma.notification.deleteMany({
    where: { userId, isRead: true },
  });
  return { deleted: result.count };
}

/**
 * ANNUAL AUTOMATED RETENTION CLEANUP
 *
 * Business Requirement:
 * Automatically runs each year / New Year.
 * Keeps the latest 6 months of notifications intact.
 * Clears old notifications created prior to the 6-month threshold.
 */
export async function runAnnualNotificationCleanup(): Promise<NotificationCleanupResultDto> {
  const now = new Date();

  // Compute cutoff threshold: exactly 6 months prior to today
  const cutoffDate = new Date(now.getTime());
  cutoffDate.setMonth(cutoffDate.getMonth() - 6);

  logger.info(
    { cutoffDate: cutoffDate.toISOString(), currentTime: now.toISOString() },
    "Starting annual notification retention cleanup: purging notifications older than 6 months...",
  );

  const result = await prisma.notification.deleteMany({
    where: {
      createdAt: {
        lt: cutoffDate,
      },
    },
  });

  logger.info(
    {
      deletedCount: result.count,
      cutoffDate: cutoffDate.toISOString(),
      retentionRule: "Preserves latest 6 months",
    },
    "Annual notification retention cleanup executed successfully",
  );

  return {
    deletedCount: result.count,
    cutoffDate: cutoffDate.toISOString(),
    executedAt: now.toISOString(),
    policy: "Annual automation: latest 6 months retained, older records purged",
  };
}

/**
 * Gets retention policy statistics and next scheduled automation info.
 */
export async function getCleanupPolicyInfo(): Promise<NotificationCleanupPolicyDto> {
  const now = new Date();
  const cutoffDate = new Date(now.getTime());
  cutoffDate.setMonth(cutoffDate.getMonth() - 6);

  // Compute next New Year's Day (Jan 1, 00:00:00 UTC)
  const nextYear = now.getUTCFullYear() + 1;
  const nextScheduledRun = new Date(Date.UTC(nextYear, 0, 1, 0, 0, 0)).toISOString();

  const [eligibleForCleanupCount, retainedRecentCount] = await Promise.all([
    prisma.notification.count({
      where: { createdAt: { lt: cutoffDate } },
    }),
    prisma.notification.count({
      where: { createdAt: { gte: cutoffDate } },
    }),
  ]);

  return {
    policy: "Annual New Year automation: keeps latest 6 months, clears older history",
    retentionMonths: 6,
    cutoffDateEstimated: cutoffDate.toISOString(),
    eligibleForCleanupCount,
    retainedRecentCount,
    nextScheduledRun,
  };
}
