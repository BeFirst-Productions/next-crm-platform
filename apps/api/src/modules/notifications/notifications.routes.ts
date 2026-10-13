import { Router } from "express";
import * as controller from "@/modules/notifications/notifications.controller";
import { authenticate } from "@/common/middleware/authenticate";
import { requireRole } from "@/common/middleware/authorize";
import { validate } from "@/common/middleware/validate";
import { z } from "zod";

const idParamSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
});

const bulkIdsSchema = z.object({
  body: z.object({
    ids: z.array(z.string().uuid()).min(1, "At least one notification ID is required"),
  }),
});

const router = Router();
router.use(authenticate);

// Listing & Statistics
router.get("/", controller.list);
router.get("/stats", controller.stats);

// Read state updates
router.patch("/read-all", controller.markAllRead);
router.patch("/bulk-read", validate(bulkIdsSchema), controller.markBulkRead);
router.patch("/:id/read", validate(idParamSchema), controller.markRead);

// Deletions
router.delete("/clear-read", controller.clearRead);
router.delete("/bulk", validate(bulkIdsSchema), controller.removeBulk);
router.post("/bulk-delete", validate(bulkIdsSchema), controller.removeBulk);
router.delete("/:id", validate(idParamSchema), controller.remove);

// Automated retention policy & maintenance (Admin restricted)
router.get("/admin/cleanup-info", requireRole("SUPER_ADMIN", "ADMIN"), controller.getCleanupInfo);
router.post("/admin/cleanup", requireRole("SUPER_ADMIN", "ADMIN"), controller.triggerCleanup);

export default router;
