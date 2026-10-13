import { NotificationType } from "@prisma/client";

export interface NotificationDto {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  referenceType?: string | null;
  referenceId?: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationStatsDto {
  total: number;
  unread: number;
  read: number;
  byType: Record<string, number>;
}

export interface NotificationListResponseDto {
  items: NotificationDto[];
  total: number;
  unreadCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface NotificationCleanupResultDto {
  deletedCount: number;
  cutoffDate: string;
  executedAt: string;
  policy: string;
}

export interface NotificationCleanupPolicyDto {
  policy: string;
  retentionMonths: number;
  cutoffDateEstimated: string;
  eligibleForCleanupCount: number;
  retainedRecentCount: number;
  nextScheduledRun: string;
}
