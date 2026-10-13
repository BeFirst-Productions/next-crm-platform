import { logger } from "@/config/logger";
import { runAnnualNotificationCleanup } from "@/modules/notifications/notifications.service";

let isCronRunning = false;
let lastCleanedYear = 0;
let checkIntervalTimer: NodeJS.Timeout | null = null;

/**
 * Checks if the annual retention cleanup needs to run.
 * Triggers on January 1st every year.
 * Retains latest 6 months of notifications, purges older data.
 */
async function checkAndRunAnnualCleanup(): Promise<void> {
  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const currentMonth = now.getUTCMonth(); // 0 = January
  const currentDay = now.getUTCDate(); // 1 = 1st of month

  // Trigger if today is January 1st and hasn't run yet for this calendar year
  if (currentMonth === 0 && currentDay === 1 && lastCleanedYear !== currentYear) {
    if (isCronRunning) return;
    isCronRunning = true;

    try {
      logger.info(
        { year: currentYear },
        "New Year detected (Jan 1) — Executing annual notification retention automation...",
      );
      const result = await runAnnualNotificationCleanup();
      lastCleanedYear = currentYear;
      logger.info(
        { result },
        "Annual notification retention automation finished successfully for year %d",
        currentYear,
      );
    } catch (err) {
      logger.error({ err }, "Error executing annual notification retention automation");
    } finally {
      isCronRunning = false;
    }
  }
}

/**
 * Initializes the annual automated retention cleanup service.
 * Registers an interval checker that verifies date transitions.
 */
export function initNotificationCleanupScheduler(): void {
  logger.info(
    "  ↳ Initializing Annual Notification Retention Scheduler (keeps latest 6 months, auto-clears on New Year)...",
  );

  // Check immediately on startup in case server boots up on Jan 1
  void checkAndRunAnnualCleanup();

  // Run check every hour to reliably catch January 1st rollover
  const ONE_HOUR_MS = 60 * 60 * 1000;
  checkIntervalTimer = setInterval(() => {
    void checkAndRunAnnualCleanup();
  }, ONE_HOUR_MS);

  // Unref timer so it doesn't prevent Node process shutdown
  if (checkIntervalTimer.unref) {
    checkIntervalTimer.unref();
  }
}

/**
 * Cleans up scheduler timer on graceful shutdown.
 */
export function stopNotificationCleanupScheduler(): void {
  if (checkIntervalTimer) {
    clearInterval(checkIntervalTimer);
    checkIntervalTimer = null;
  }
}
