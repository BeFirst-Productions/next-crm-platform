import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock dependencies before importing service
vi.mock("@/lib/prisma", () => ({
  prisma: {
    notification: {
      create: vi.fn(),
      createMany: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      groupBy: vi.fn(),
      updateMany: vi.fn(),
      deleteMany: vi.fn(),
      findUnique: vi.fn(),
    },
    user: {
      findMany: vi.fn(),
    },
  },
}));

vi.mock("@/config/logger", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}));

vi.mock("@/common/socket/socket.server", () => ({
  emitToRole: vi.fn(),
  emitToUser: vi.fn(),
}));

import { prisma } from "@/lib/prisma";
import {
  runAnnualNotificationCleanup,
  getCleanupPolicyInfo,
  deleteNotification,
  deleteBulkNotifications,
} from "./notifications.service";

describe("Notification Service - Annual Retention & 6-Month Automation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should calculate cutoff date exactly 6 months prior and delete older notifications", async () => {
    vi.mocked(prisma.notification.deleteMany).mockResolvedValue({ count: 42 });

    const beforeCall = new Date();
    const result = await runAnnualNotificationCleanup();
    const afterCall = new Date();

    expect(result.deletedCount).toBe(42);
    expect(result.policy).toContain("latest 6 months retained");

    expect(prisma.notification.deleteMany).toHaveBeenCalledTimes(1);
    const deleteArgs = vi.mocked(prisma.notification.deleteMany).mock.calls[0][0];

    // Verify cutoff date is 6 months ago
    const passedCutoff = (deleteArgs?.where?.createdAt as unknown as { lt: Date })?.lt;
    expect(passedCutoff).toBeInstanceOf(Date);

    const sixMonthsAgoMin = new Date(beforeCall.getTime());
    sixMonthsAgoMin.setMonth(sixMonthsAgoMin.getMonth() - 6);

    const sixMonthsAgoMax = new Date(afterCall.getTime());
    sixMonthsAgoMax.setMonth(sixMonthsAgoMax.getMonth() - 6);

    expect(passedCutoff.getTime()).toBeGreaterThanOrEqual(sixMonthsAgoMin.getTime() - 1000);
    expect(passedCutoff.getTime()).toBeLessThanOrEqual(sixMonthsAgoMax.getTime() + 1000);
  });

  it("should return accurate policy snapshot with retained vs eligible counts", async () => {
    vi.mocked(prisma.notification.count)
      .mockResolvedValueOnce(15) // eligible (> 6mo)
      .mockResolvedValueOnce(85); // retained (<= 6mo)

    const policy = await getCleanupPolicyInfo();

    expect(policy.retentionMonths).toBe(6);
    expect(policy.eligibleForCleanupCount).toBe(15);
    expect(policy.retainedRecentCount).toBe(85);
    expect(new Date(policy.nextScheduledRun).getUTCMonth()).toBe(0); // January
    expect(new Date(policy.nextScheduledRun).getUTCDate()).toBe(1); // 1st
  });

  describe("Delete Validation", () => {
    it("should throw NotFoundError if notification does not exist on single delete", async () => {
      vi.mocked(prisma.notification.findUnique).mockResolvedValue(null);

      await expect(deleteNotification("user-1", "non-existent-id")).rejects.toThrow(
        "Notification not found",
      );
    });

    it("should throw ForbiddenError if notification belongs to another user", async () => {
      vi.mocked(prisma.notification.findUnique).mockResolvedValue({
        id: "notif-1",
        userId: "user-2",
      } as never);

      await expect(deleteNotification("user-1", "notif-1")).rejects.toThrow(
        "Cannot delete notification belonging to another user",
      );
    });

    it("should successfully delete notification when user owns it", async () => {
      vi.mocked(prisma.notification.findUnique).mockResolvedValue({
        id: "notif-1",
        userId: "user-1",
      } as never);
      vi.mocked(prisma.notification.deleteMany).mockResolvedValue({ count: 1 });

      const res = await deleteNotification("user-1", "notif-1");
      expect(res.deleted).toBe(1);
    });

    it("should throw BadRequestError if bulk delete has empty ids list", async () => {
      await expect(deleteBulkNotifications("user-1", [])).rejects.toThrow(
        "At least one notification ID must be selected",
      );
    });
  });
});
