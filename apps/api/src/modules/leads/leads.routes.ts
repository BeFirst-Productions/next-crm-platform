import { Router } from "express";
import * as controller from "@/modules/leads/leads.controller";
import { authenticate } from "@/common/middleware/authenticate";
import { authorize } from "@/common/middleware/authorize";
import { validate } from "@/common/middleware/validate";
import { PERMISSIONS } from "@/common/constants/roles";
import {
  addLeadNoteSchema, assignLeadSchema, convertLeadSchema, createLeadSchema, idParamSchema, listLeadsSchema, updateLeadSchema,
} from "@/modules/leads/leads.validation";

const router = Router();
router.use(authenticate);

router.get("/", authorize(PERMISSIONS.LEADS_LIST), validate(listLeadsSchema), controller.list);
router.get("/stats", authorize(PERMISSIONS.LEADS_LIST), controller.stats);
router.get("/sources", authorize(PERMISSIONS.LEADS_LIST), controller.sources);
router.post("/import", authorize(PERMISSIONS.LEADS_CREATE), controller.importLeads);
router.get("/:id", authorize(PERMISSIONS.LEADS_LIST), validate(idParamSchema), controller.getById);
router.post("/", authorize(PERMISSIONS.LEADS_CREATE), validate(createLeadSchema), controller.create);
router.patch("/:id", authorize(PERMISSIONS.LEADS_EDIT), validate(updateLeadSchema), controller.update);
router.post("/:id/convert", authorize(PERMISSIONS.LEADS_EDIT), validate(convertLeadSchema), controller.convert);
router.post("/:id/assign", authorize(PERMISSIONS.LEADS_EDIT), validate(assignLeadSchema), controller.assign);
router.post("/:id/notes", authorize(PERMISSIONS.LEADS_EDIT), validate(addLeadNoteSchema), controller.addNote);
router.delete("/:id", authorize(PERMISSIONS.LEADS_DELETE), validate(idParamSchema), controller.remove);

export default router;
