import { Request, Response } from "express";
import { ApiResponse } from "@/common/utils/ApiResponse";
import * as service from "@/modules/leads/leads.service";

export async function list(req: Request, res: Response) {
  const q = req.query as unknown as {
    page: number;
    limit: number;
    status?: string;
    priority?: string;
    sourceId?: string;
    source?: string;
    conversionStatus?: string;
    assignedStaffId?: string;
    staff?: string;
    researchExecutiveId?: string;
    industry?: string;
    search?: string;
  };
  const { items, meta } = await service.listLeads({
    ...q,
    actorId: req.user!.sub,
    actorRole: req.user!.role,
  });
  return ApiResponse.success(res, items, "Leads fetched", 200, meta);
}

export async function stats(req: Request, res: Response) {
  const data = await service.getLeadStats(req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.success(res, data, "Lead statistics fetched");
}

export async function sources(_req: Request, res: Response) {
  const sourcesList = await service.getLeadSources();
  return ApiResponse.success(res, sourcesList, "Lead sources fetched");
}

import { RoleName } from "@/common/constants/roles";

export async function getById(req: Request, res: Response) {
  const lead = await service.getLeadById(req.params.id, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.success(res, lead, "Lead fetched");
}

export async function create(req: Request, res: Response) {
  const lead = await service.createLead(req.body, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.created(res, lead, "Lead created");
}

export async function update(req: Request, res: Response) {
  const lead = await service.updateLead(req.params.id, req.body, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.success(res, lead, "Lead updated");
}

export async function convert(req: Request, res: Response) {
  const client = await service.convertLeadToClient(req.params.id, req.body, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.created(res, client, "Lead successfully converted to Client");
}

export async function assign(req: Request, res: Response) {
  const lead = await service.assignLead(req.params.id, req.body.staffId, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.success(res, lead, "Lead assigned");
}

export async function addNote(req: Request, res: Response) {
  const note = await service.addLeadNote(req.params.id, req.body.note, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.created(res, note, "Note added");
}

export async function remove(req: Request, res: Response) {
  await service.deleteLead(req.params.id, req.user!.sub, req.user!.role as RoleName);
  return ApiResponse.noContent(res);
}

export async function importLeads(req: Request, res: Response) {
  const items = req.body.leads || req.body.items || (Array.isArray(req.body) ? req.body : []);
  const mode = req.body.mode || "update_existing";
  const result = await service.importLeads(items, req.user!.sub, req.user!.role as RoleName, mode);
  return ApiResponse.success(res, result, `Processed ${result.createdCount + result.updatedCount} leads`);
}
