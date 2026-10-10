import { apiClient } from "@/lib/api-client";
import type {
  LeadDto,
  CreateLeadPayload,
  UpdateLeadPayload,
  ConvertLeadToClientPayload,
  LeadStatsDto,
  ImportLeadsResultDto,
  ImportLeadItem,
} from "@next-digital-crm/shared-types";

export interface LeadFilterParams {
  page?: number;
  limit?: number;
  status?: string;
  priority?: string;
  sourceId?: string;
  source?: string;
  assignedStaffId?: string;
  staff?: string;
  industry?: string;
  search?: string;
}

export interface LeadsListResponse {
  items: LeadDto[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function fetchLeads(params: LeadFilterParams = {}): Promise<LeadsListResponse> {
  const query = new URLSearchParams();

  if (params.page) query.append("page", String(params.page));
  if (params.limit) query.append("limit", String(params.limit));
  if (params.status && params.status !== "All Status" && params.status !== "ALL") {
    query.append("status", params.status);
  }
  if (params.priority && params.priority !== "All Priority" && params.priority !== "ALL") {
    query.append("priority", params.priority);
  }
  if (params.source && params.source !== "All Source") {
    query.append("source", params.source);
  }
  if (params.sourceId && params.sourceId !== "All Source") {
    query.append("sourceId", params.sourceId);
  }
  if (params.staff && params.staff !== "All Staff") {
    query.append("staff", params.staff);
  }
  if (params.assignedStaffId && params.assignedStaffId !== "All Staff") {
    query.append("assignedStaffId", params.assignedStaffId);
  }
  if (params.industry) {
    query.append("industry", params.industry);
  }
  if (params.search && params.search.trim()) {
    query.append("search", params.search.trim());
  }

  const queryString = query.toString();
  const endpoint = `/leads${queryString ? `?${queryString}` : ""}`;

  const res = await apiClient<LeadDto[]>(endpoint);

  return {
    items: Array.isArray(res.data) ? res.data : [],
    meta: res.meta || {
      page: params.page || 1,
      limit: params.limit || 10,
      total: Array.isArray(res.data) ? res.data.length : 0,
      totalPages: 1,
    },
  };
}

export async function fetchLeadStats(): Promise<LeadStatsDto> {
  const res = await apiClient<LeadStatsDto>("/leads/stats");
  return res.data;
}

export async function fetchLeadSources(): Promise<Array<{ id: string; name: string }>> {
  const res = await apiClient<Array<{ id: string; name: string }>>("/leads/sources");
  return Array.isArray(res.data) ? res.data : [];
}

export async function fetchStaffMembers(): Promise<Array<{ id: string; name: string; email?: string; avatarUrl?: string }>> {
  try {
    const res = await apiClient<Array<{ id: string; name: string; email?: string; avatarUrl?: string }>>("/users?limit=50");
    if (Array.isArray(res.data)) {
      return res.data;
    }
  } catch {
    // Graceful fallback
  }
  return [];
}

export async function fetchLeadById(id: string): Promise<LeadDto> {
  const res = await apiClient<LeadDto>(`/leads/${id}`);
  return res.data;
}

export async function createLead(payload: CreateLeadPayload): Promise<LeadDto> {
  const res = await apiClient<LeadDto>("/leads", {
    method: "POST",
    body: payload,
  });
  return res.data;
}

export async function updateLead(id: string, payload: UpdateLeadPayload): Promise<LeadDto> {
  const res = await apiClient<LeadDto>(`/leads/${id}`, {
    method: "PATCH",
    body: payload,
  });
  return res.data;
}

export async function deleteLead(id: string): Promise<void> {
  await apiClient<void>(`/leads/${id}`, {
    method: "DELETE",
  });
}

export async function convertLead(id: string, payload: ConvertLeadToClientPayload): Promise<any> {
  const res = await apiClient<any>(`/leads/${id}/convert`, {
    method: "POST",
    body: payload,
  });
  return res.data;
}

export async function importLeads(
  leads: ImportLeadItem[],
  mode: "update_existing" | "skip_existing" = "update_existing"
): Promise<ImportLeadsResultDto> {
  const res = await apiClient<ImportLeadsResultDto>("/leads/import", {
    method: "POST",
    body: { leads, mode },
  });
  return res.data;
}
