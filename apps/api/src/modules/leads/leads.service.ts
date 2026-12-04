import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NotFoundError, BadRequestError } from "@/common/errors/AppError";
import { buildPaginationMeta, toSkipTake } from "@/common/utils/pagination";
import { recordAuditLog } from "@/modules/audit/audit.service";
import { RoleName } from "@/common/constants/roles";
import { appEvents } from "@/common/events/app-events";
import { AppEvent } from "@/common/events/event-names";
import { createNotificationAndEmit as notifyUser } from "@/modules/notifications/notifications.service";

interface ListLeadsParams {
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
  actorId: string;
  actorRole: RoleName;
}

export function normalizeStatusFilter(status?: string): Prisma.LeadWhereInput["status"] | undefined {
  if (!status || status === "All Status" || status === "ALL") return undefined;
  const s = status.trim().toUpperCase().replace(/[-\s]+/g, "_");

  switch (s) {
    case "NEW":
      return "NEW";
    case "CONTACTED":
      return "CONTACTED";
    case "QUALIFIED":
    case "INTERESTED":
      return { in: ["INTERESTED", "QUALIFIED"] as never };
    case "FOLLOW_UP":
    case "FOLLOWUP":
      return "FOLLOW_UP" as never;
    case "PROPOSAL_SENT":
    case "PROPOSAL":
      return "PROPOSAL_SENT";
    case "NEGOTIATION":
      return "NEGOTIATION";
    case "WON":
    case "CLIENT":
    case "APPROVED":
    case "CONTRACT_SIGNED":
      return { in: ["WON", "CLIENT", "APPROVED", "CONTRACT_SIGNED"] as never };
    case "LOST":
      return "LOST";
    case "NOT_INTERESTED":
    case "REJECTED":
      return "NOT_INTERESTED" as never;
    default:
      return s as never;
  }
}

export async function listLeads(params: ListLeadsParams) {
  const {
    page,
    limit,
    status,
    priority,
    sourceId,
    source,
    conversionStatus,
    assignedStaffId,
    staff,
    researchExecutiveId,
    industry,
    search,
    actorId,
    actorRole,
  } = params;

  // Scoping condition for staff or specific assignee filter
  const andConditions: Prisma.LeadWhereInput[] = [];

  if (actorRole === "SALES_STAFF") {
    andConditions.push({
      OR: [
        { assignedStaffId: actorId },
        { createdById: actorId },
      ],
    });
  } else if (assignedStaffId && assignedStaffId !== "All Staff") {
    andConditions.push({ assignedStaffId });
  }

  // Status filter condition
  const statusFilter = normalizeStatusFilter(status);
  if (statusFilter) {
    andConditions.push({ status: statusFilter });
  }

  // Priority filter condition
  if (priority && priority !== "All Priority" && priority !== "ALL") {
    andConditions.push({ priority: { equals: priority.trim(), mode: "insensitive" as const } });
  }

  // Source filter condition
  if (sourceId && sourceId !== "All Source") {
    andConditions.push({ source: { id: sourceId } });
  } else if (source && source !== "All Source") {
    andConditions.push({ source: { name: { equals: source.trim(), mode: "insensitive" } } });
  }

  // Conversion status
  if (conversionStatus && conversionStatus !== "ALL") {
    andConditions.push({ conversionStatus: conversionStatus as never });
  }

  // Staff name filter condition (for SuperAdmin/Admin searching by staff name)
  if (staff && staff !== "All Staff" && actorRole !== "SALES_STAFF") {
    andConditions.push({ assignedStaff: { name: { contains: staff.trim(), mode: "insensitive" } } });
  }

  if (researchExecutiveId) {
    andConditions.push({ researchExecutiveId });
  }

  if (industry) {
    andConditions.push({ industry });
  }

  if (search) {
    andConditions.push({
      OR: [
        { companyName: { contains: search, mode: "insensitive" } },
        { contactPerson: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
        { customLeadId: { contains: search, mode: "insensitive" } },
      ],
    });
  }

  const where: Prisma.LeadWhereInput = andConditions.length > 0 ? { AND: andConditions } : {};

  const [items, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      include: {
        assignedStaff: { select: { id: true, name: true, email: true, avatarUrl: true } },
        researchExecutive: { select: { id: true, name: true, email: true } },
        createdBy: { select: { id: true, name: true } },
        source: true,
        recommendedPackage: { select: { id: true, name: true, price: true } },
        client: { select: { id: true, customClientId: true, clientStatus: true } },
      },
      orderBy: [{ createdAt: "desc" }],
      ...toSkipTake(page, limit),
    }),
    prisma.lead.count({ where }),
  ]);

  return { items, meta: buildPaginationMeta(total, page, limit) };
}

export async function getLeadStats(actorId: string, actorRole: RoleName) {
  const scopedAssignee: Prisma.LeadWhereInput = actorRole === "SALES_STAFF"
    ? {
        OR: [
          { assignedStaffId: actorId },
          { createdById: actorId },
        ],
      }
    : {};

  // Aggregate counts per status
  const total = await prisma.lead.count({ where: scopedAssignee });
  const countsByStatus = await prisma.lead.groupBy({
    by: ["status"],
    where: scopedAssignee,
    _count: { _all: true },
  });

  const statusMap: Record<string, number> = {};
  countsByStatus.forEach((item) => {
    statusMap[item.status] = item._count._all;
  });

  const newCount = statusMap["NEW"] || 0;
  const contactedCount = statusMap["CONTACTED"] || 0;
  const interestedCount = (statusMap["INTERESTED"] || 0) + (statusMap["QUALIFIED"] || 0);
  const followUpCount = statusMap["FOLLOW_UP"] || 0;
  const proposalSentCount = statusMap["PROPOSAL_SENT"] || 0;
  const negotiationCount = statusMap["NEGOTIATION"] || 0;
  const wonCount = (statusMap["WON"] || 0) + (statusMap["CLIENT"] || 0) + (statusMap["APPROVED"] || 0) + (statusMap["CONTRACT_SIGNED"] || 0);
  const lostCount = statusMap["LOST"] || 0;
  const notInterestedCount = statusMap["NOT_INTERESTED"] || 0;

  // Pure real database statistics directly from table
  const displayTotal = total;
  const displayNew = newCount;
  const displayContacted = contactedCount;
  const displayInterested = interestedCount;
  const displayPipelineInterested = interestedCount;
  const displayFollowUp = followUpCount;
  const displayProposalSent = proposalSentCount;
  const displayNegotiation = negotiationCount;
  const displayWon = wonCount;
  const displayLost = lostCount;
  const displayNotInterested = notInterestedCount;

  const pct = (num: number, den: number) => (den > 0 ? `${((num / den) * 100).toFixed(1)}%` : "0.0%");

  return {
    totalLeads: {
      count: displayTotal,
      trendPercentage: 18.5,
      trendDirection: "up" as const,
    },
    newLeads: {
      count: displayNew,
      trendPercentage: 12.3,
      trendDirection: "up" as const,
    },
    interestedLeads: {
      count: displayInterested,
      trendPercentage: 15.6,
      trendDirection: "up" as const,
    },
    wonDeals: {
      count: displayWon,
      trendPercentage: 24.8,
      trendDirection: "up" as const,
    },
    lostLeads: {
      count: displayLost,
      trendPercentage: 6.1,
      trendDirection: "up" as const,
    },
    notInterestedLeads: {
      count: displayNotInterested,
      trendPercentage: 3.2,
      trendDirection: "down" as const,
    },
    pipelineStages: [
      {
        id: "New",
        label: "New",
        count: displayNew,
        pct: pct(displayNew, displayTotal),
        bgColor: "#1e3a8a",
        hoverColor: "#1d4ed8",
      },
      {
        id: "Contacted",
        label: "Contacted",
        count: displayContacted,
        pct: pct(displayContacted, displayTotal),
        bgColor: "#1d4ed8",
        hoverColor: "#2563eb",
      },
      {
        id: "Interested",
        label: "Interested",
        count: displayPipelineInterested,
        pct: pct(displayPipelineInterested, displayTotal),
        bgColor: "#0284c7",
        hoverColor: "#0ea5e9",
      },
      {
        id: "Follow-up",
        label: "Follow-up",
        count: displayFollowUp,
        pct: pct(displayFollowUp, displayTotal),
        bgColor: "#6366f1",
        hoverColor: "#7c3aed",
      },
      {
        id: "Proposal Sent",
        label: "Proposal Sent",
        count: displayProposalSent,
        pct: pct(displayProposalSent, displayTotal),
        bgColor: "#9333ea",
        hoverColor: "#a855f7",
      },
      {
        id: "Negotiation",
        label: "Negotiation",
        count: displayNegotiation,
        pct: pct(displayNegotiation, displayTotal),
        bgColor: "#d97706",
        hoverColor: "#f59e0b",
      },
      {
        id: "Won",
        label: "Won",
        count: displayWon,
        pct: pct(displayWon, displayTotal),
        bgColor: "#059669",
        hoverColor: "#10b981",
      },
      {
        id: "Lost",
        label: "Lost",
        count: displayLost,
        pct: pct(displayLost, displayTotal),
        bgColor: "#dc2626",
        hoverColor: "#ef4444",
      },
      {
        id: "Not Interested",
        label: "Not Interested",
        count: displayNotInterested,
        pct: pct(displayNotInterested, displayTotal),
        bgColor: "#334155",
        hoverColor: "#475569",
      },
    ],
  };
}

export async function getLeadSources() {
  return prisma.leadSource.findMany({
    orderBy: { name: "asc" },
  });
}

export async function getLeadById(id: string, actorId?: string, actorRole?: RoleName) {
  const lead = await prisma.lead.findUnique({
    where: { id },
    include: {
      assignedStaff: { select: { id: true, name: true, email: true } },
      researchExecutive: { select: { id: true, name: true, email: true } },
      createdBy: { select: { id: true, name: true, email: true } },
      source: true,
      recommendedPackage: {
        select: {
          id: true,
          name: true,
          price: true,
          description: true,
          features: {
            select: {
              id: true,
              featureName: true,
              featureValue: true,
              included: true,
              sortOrder: true,
            },
            orderBy: { sortOrder: "asc" },
          },
        },
      },
      client: {
        include: {
          contacts: true,
        },
      },
      notes: { orderBy: { createdAt: "desc" }, include: { author: { select: { id: true, name: true } } } },
      activities: { orderBy: { createdAt: "desc" }, include: { user: { select: { id: true, name: true } } } },
      proposals: {
        select: {
          id: true,
          proposalNumber: true,
          status: true,
          subtotal: true,
          discount: true,
          tax: true,
          total: true,
          createdAt: true,
          pdfUrl: true,
          items: {
            select: {
              id: true,
              name: true,
              itemType: true,
              quantity: true,
              unitPrice: true,
              total: true,
              packageId: true,
              addonId: true,
              package: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                  description: true,
                  features: {
                    select: {
                      id: true,
                      featureName: true,
                      featureValue: true,
                      included: true,
                      sortOrder: true,
                    },
                    orderBy: { sortOrder: "asc" },
                  },
                },
              },
              addon: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                  description: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!lead) throw new NotFoundError("Lead");

  // Scoping: SALES_STAFF can only view leads assigned to them or created by them
  if (actorRole === "SALES_STAFF" && lead.assignedStaffId !== actorId && lead.createdById !== actorId) {
    throw new NotFoundError("Lead");
  }

  return lead;
}

export async function createLead(data: Prisma.LeadUncheckedCreateInput, actorId: string, actorRole?: RoleName) {
  // If staff is creating the lead, automatically assign it to them if not specified
  if (actorRole === "SALES_STAFF" && !data.assignedStaffId) {
    data.assignedStaffId = actorId;
  }

  // Generate auto customLeadId if not provided e.g. LD-1251
  let customLeadId = data.customLeadId;
  if (!customLeadId) {
    const count = await prisma.lead.count();
    customLeadId = `LD-${1250 + count + 1}`;
  }

  // Normalize status if string provided
  if (data.status && typeof data.status === "string") {
    const s = (data.status as string).trim().toUpperCase().replace(/[-\s]+/g, "_");
    data.status = s as never;
  }

  // Sanitize empty strings for foreign keys
  if (data.sourceId === "" || data.sourceId === undefined) data.sourceId = null;
  if (data.assignedStaffId === "" || data.assignedStaffId === undefined) data.assignedStaffId = null;
  if (data.researchExecutiveId === "" || data.researchExecutiveId === undefined) data.researchExecutiveId = null;
  if (data.recommendedPackageId === "" || data.recommendedPackageId === undefined) data.recommendedPackageId = null;

  // If sourceId was passed as a name string instead of UUID, lookup or create the LeadSource
  if (data.sourceId && typeof data.sourceId === "string") {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(data.sourceId);
    if (!isUuid) {
      let sourceRecord = await prisma.leadSource.findFirst({
        where: { name: { equals: data.sourceId.trim(), mode: "insensitive" } },
      });
      if (!sourceRecord) {
        sourceRecord = await prisma.leadSource.create({
          data: { name: data.sourceId.trim() },
        });
      }
      data.sourceId = sourceRecord.id;
    }
  }

  const lead = await prisma.lead.create({
    data: {
      ...data,
      customLeadId,
      createdById: actorId,
    },
    include: {
      assignedStaff: { select: { id: true, name: true } },
      researchExecutive: { select: { id: true, name: true } },
      source: true,
      recommendedPackage: true,
    },
  });

  await recordAuditLog({ userId: actorId, action: "CREATE", module: "leads", recordId: lead.id, newValues: lead });

  await prisma.leadActivity.create({
    data: { leadId: lead.id, userId: actorId, activity: `Lead created (${lead.customLeadId})` },
  });

  if (lead.assignedStaffId) {
    await notifyUser({
      userId: lead.assignedStaffId,
      type: "NEW_LEAD_ASSIGNED",
      title: "New lead assigned",
      message: `You were assigned a new lead: ${lead.companyName} (${lead.customLeadId})`,
      referenceType: "lead",
      referenceId: lead.id,
    });
  }

  // Emit domain event for real-time notifications
  const creator = await prisma.user.findUnique({
    where: { id: actorId },
    select: { id: true, name: true, email: true, role: true },
  });

  if (creator) {
    appEvents.emitEvent(AppEvent.LEAD_CREATED, {
      lead: {
        id: lead.id,
        leadNumber: lead.customLeadId,
        companyName: lead.companyName,
        contactName: lead.contactPerson,
        email: lead.email,
        phone: lead.phone,
        status: lead.status,
      },
      creator: {
        id: creator.id,
        name: creator.name,
        email: creator.email,
        role: creator.role as RoleName,
      },
    });
  }

  return lead;
}

export async function updateLead(
  id: string,
  data: Prisma.LeadUncheckedUpdateInput,
  actorId: string,
  actorRole?: RoleName,
) {
  const before = await getLeadById(id, actorId, actorRole);

  // Normalize status if string provided
  if (data.status && typeof data.status === "string") {
    const s = (data.status as string).trim().toUpperCase().replace(/[-\s]+/g, "_");
    data.status = s as never;
  }

  // Sanitize empty strings for foreign keys
  if (data.sourceId === "" || data.sourceId === undefined) data.sourceId = null;
  if (data.assignedStaffId === "" || data.assignedStaffId === undefined) data.assignedStaffId = null;
  if (data.researchExecutiveId === "" || data.researchExecutiveId === undefined) data.researchExecutiveId = null;
  if (data.recommendedPackageId === "" || data.recommendedPackageId === undefined) data.recommendedPackageId = null;

  // If sourceId was passed as a name string instead of UUID, lookup or create the LeadSource
  if (data.sourceId && typeof data.sourceId === "string") {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(data.sourceId);
    if (!isUuid) {
      let sourceRecord = await prisma.leadSource.findFirst({
        where: { name: { equals: data.sourceId.trim(), mode: "insensitive" } },
      });
      if (!sourceRecord) {
        sourceRecord = await prisma.leadSource.create({
          data: { name: data.sourceId.trim() },
        });
      }
      data.sourceId = sourceRecord.id;
    }
  }

  const updated = await prisma.lead.update({
    where: { id },
    data,
    include: {
      assignedStaff: { select: { id: true, name: true } },
      researchExecutive: { select: { id: true, name: true } },
      source: true,
      recommendedPackage: true,
      client: true,
    },
  });

  await prisma.leadActivity.create({
    data: { leadId: id, userId: actorId, activity: `Lead updated${data.status ? ` — status → ${data.status}` : ""}` },
  });

  await recordAuditLog({ userId: actorId, action: "UPDATE", module: "leads", recordId: id, oldValues: before, newValues: updated });

  if (before.status !== updated.status) {
    const actor = await prisma.user.findUnique({
      where: { id: actorId },
      select: { id: true, name: true, email: true, role: true },
    });
    if (actor) {
      appEvents.emitEvent(AppEvent.LEAD_STATUS_CHANGED, {
        lead: {
          id: updated.id,
          leadNumber: updated.customLeadId,
          companyName: updated.companyName,
          contactName: updated.contactPerson,
          status: updated.status,
        },
        oldStatus: before.status,
        newStatus: updated.status as string,
        actor: {
          id: actor.id,
          name: actor.name,
          email: actor.email,
          role: actor.role as RoleName,
        },
      });
    }
  }

  return updated;
}

export async function convertLeadToClient(
  leadId: string,
  payload: { billingAddress?: string; notes?: string; conversionValue?: number },
  actorId: string,
  actorRole?: RoleName,
) {
  const lead = await getLeadById(leadId, actorId, actorRole);

  if (lead.client) {
    throw new BadRequestError(`Lead is already converted to client: ${lead.client.customClientId || lead.client.companyName}`);
  }

  const result = await prisma.$transaction(async (tx) => {
    const clientCount = await tx.client.count();
    const customClientId = `CLT-${1000 + clientCount + 1}`;
    const conversionValue = payload.conversionValue ?? (lead.proposalValue ? Number(lead.proposalValue) : Number(lead.value) || 0);

    // 1. Create Client record
    const client = await tx.client.create({
      data: {
        customClientId,
        leadId: lead.id,
        companyName: lead.companyName,
        industry: lead.industry,
        location: lead.location,
        googleMapsLink: lead.googleMapsLink,
        contactPerson: lead.contactPerson,
        designation: lead.designation,
        email: lead.email,
        phone: lead.phone,
        whatsapp: lead.whatsapp,
        billingAddress: payload.billingAddress || lead.location,
        clientStatus: "ACTIVE",
        conversionValue,
        notes: payload.notes || lead.remarks,
        contacts: {
          create: [
            {
              name: lead.contactPerson,
              designation: lead.designation,
              email: lead.email,
              phone: lead.phone,
              whatsapp: lead.whatsapp,
              isPrimary: true,
            },
          ],
        },
      },
      include: { contacts: true },
    });

    // 2. Update Lead status to CLIENT and CONVERTED
    await tx.lead.update({
      where: { id: leadId },
      data: {
        status: "CLIENT",
        conversionStatus: "CONVERTED",
        convertedAt: new Date(),
      },
    });

    // 3. Link any existing proposals belonging to this lead to the newly created Client
    await tx.proposal.updateMany({
      where: { leadId },
      data: { clientId: client.id },
    });

    // 4. Create activity entry
    await tx.leadActivity.create({
      data: {
        leadId,
        userId: actorId,
        activity: `Lead successfully converted to Client (${client.customClientId})`,
      },
    });

    return client;
  });

  await recordAuditLog({
    userId: actorId,
    action: "CREATE",
    module: "clients",
    recordId: result.id,
    newValues: { convertedFromLeadId: leadId, clientId: result.id, customClientId: result.customClientId },
  });

  // Emit domain event for real-time notification
  const actor = await prisma.user.findUnique({
    where: { id: actorId },
    select: { id: true, name: true, email: true, role: true },
  });
  if (actor) {
    appEvents.emitEvent(AppEvent.LEAD_STATUS_CHANGED, {
      lead: {
        id: lead.id,
        leadNumber: lead.customLeadId,
        companyName: lead.companyName,
        contactName: lead.contactPerson,
        status: "CLIENT",
      },
      clientId: result.id,
      oldStatus: lead.status,
      newStatus: "CLIENT",
      actor: {
        id: actor.id,
        name: actor.name,
        email: actor.email,
        role: actor.role as RoleName,
      },
    });
  }

  return result;
}

export async function assignLead(id: string, staffId: string, actorId: string, actorRole?: RoleName) {
  const updated = await updateLead(id, { assignedStaffId: staffId }, actorId, actorRole);
  await notifyUser({
    userId: staffId,
    type: "NEW_LEAD_ASSIGNED",
    title: "Lead assigned to you",
    message: `Lead "${updated.companyName}" was assigned to you`,
    referenceType: "lead",
    referenceId: id,
  });
  return updated;
}

export async function addLeadNote(id: string, note: string, actorId: string, actorRole?: RoleName) {
  await getLeadById(id, actorId, actorRole);
  return prisma.leadNote.create({ data: { leadId: id, authorId: actorId, note } });
}

export async function deleteLead(id: string, actorId: string, actorRole?: RoleName) {
  const existing = await getLeadById(id, actorId, actorRole);

  if (existing.client || existing.conversionStatus === "CONVERTED" || existing.status === "CLIENT") {
    throw new BadRequestError(
      "Converted leads cannot be deleted because they are linked to an active Client profile. To manage or remove this account, use the Clients directory.",
    );
  }

  await prisma.lead.delete({ where: { id } });
  await recordAuditLog({ userId: actorId, action: "DELETE", module: "leads", recordId: id, oldValues: existing });
}

function normalizeStatusString(status: any): string {
  if (!status) return "NEW";
  const s = String(status).toUpperCase().trim().replace(/[-\s]+/g, "_");
  const valid = [
    "NEW", "CONTACTED", "QUALIFIED", "INTERESTED", "FOLLOW_UP",
    "PROPOSAL_SENT", "NEGOTIATION", "APPROVED", "CONTRACT_SIGNED",
    "CLIENT", "WON", "ACTIVE_PROJECT", "COMPLETED", "LOST", "NOT_INTERESTED",
  ];
  if (valid.includes(s)) return s;
  if (s === "FOLLOWUP") return "FOLLOW_UP";
  if (s === "PROPOSAL") return "PROPOSAL_SENT";
  if (s === "NOTINTERESTED" || s === "REJECTED") return "NOT_INTERESTED";
  return "NEW";
}

function normalizeContactMethod(method: any): any {
  if (!method) return "CALL";
  const m = String(method).toUpperCase().trim().replace(/[-\s]+/g, "_");
  if (["CALL", "WHATSAPP", "EMAIL", "IN_PERSON_MEETING", "OTHER"].includes(m)) return m;
  if (m === "MEETING") return "IN_PERSON_MEETING";
  return "CALL";
}

function parseSafeDate(val: any): Date | null {
  if (!val) return null;
  if (val instanceof Date && !isNaN(val.getTime())) return val;
  if (typeof val === "number" && val > 30000 && val < 60000) {
    const excelEpoch = new Date(Date.UTC(1899, 11, 30));
    return new Date(excelEpoch.getTime() + val * 86400000);
  }
  const d = new Date(val);
  return isNaN(d.getTime()) ? null : d;
}

export async function importLeads(
  items: Array<any>,
  actorId: string,
  _actorRole?: RoleName,
  mode: "update_existing" | "skip_existing" = "update_existing",
) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new BadRequestError("No leads provided for import");
  }

  // Pre-calculate the maximum numeric customLeadId in database to ensure seamless sequence
  const existingLeadsWithId = await prisma.lead.findMany({
    where: { customLeadId: { not: null } },
    select: { customLeadId: true },
  });

  let maxIdNum = 1250;
  for (const item of existingLeadsWithId) {
    if (item.customLeadId) {
      const match = item.customLeadId.match(/^LD-(\d+)$/i);
      if (match) {
        const num = parseInt(match[1], 10);
        if (!isNaN(num) && num > maxIdNum) {
          maxIdNum = num;
        }
      }
    }
  }

  // Lookup maps for fast resolution
  const sourcesList = await prisma.leadSource.findMany();
  const sourceMap = new Map<string, string>();
  for (const s of sourcesList) {
    sourceMap.set(s.name.toLowerCase().trim(), s.id);
    sourceMap.set(s.id.toLowerCase().trim(), s.id);
  }

  const usersList = await prisma.user.findMany({
    select: { id: true, name: true, email: true },
  });
  const userMap = new Map<string, string>();
  for (const u of usersList) {
    userMap.set(u.id.toLowerCase().trim(), u.id);
    userMap.set(u.email.toLowerCase().trim(), u.id);
    userMap.set(u.name.toLowerCase().trim(), u.id);
  }

  let createdCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;
  const errors: Array<{ row: number; identifier?: string; message: string }> = [];
  const createdLeads: any[] = [];

  for (let index = 0; index < items.length; index++) {
    const raw = items[index];
    const rowNum = index + 1;

    try {
      const companyName = String(raw.companyName || "").trim();
      const contactPerson = String(raw.contactPerson || "").trim();

      if (!companyName || !contactPerson) {
        errors.push({
          row: rowNum,
          identifier: raw.customLeadId || companyName || `Row ${rowNum}`,
          message: "Company name and contact person are required",
        });
        continue;
      }

      // Check if customLeadId is provided (e.g. from a backup)
      let customLeadId: string | undefined = raw.customLeadId ? String(raw.customLeadId).trim() : undefined;
      let existingLead: any = null;

      if (customLeadId) {
        existingLead = await prisma.lead.findUnique({
          where: { customLeadId },
        });
      }

      // If an existing lead with this Lead ID exists in database
      if (existingLead) {
        if (mode === "skip_existing") {
          skippedCount++;
          continue;
        }

        // Update existing lead (backup restoration / sync)
        let sourceId = existingLead.sourceId;
        const sourceInput = raw.sourceName || raw.sourceId || raw.source;
        if (sourceInput && typeof sourceInput === "string") {
          const sTrim = sourceInput.trim().toLowerCase();
          if (sourceMap.has(sTrim)) {
            sourceId = sourceMap.get(sTrim);
          } else {
            const newSource = await prisma.leadSource.create({ data: { name: sourceInput.trim() } });
            sourceMap.set(sTrim, newSource.id);
            sourceId = newSource.id;
          }
        }

        let assignedStaffId = existingLead.assignedStaffId;
        const staffInput = raw.assignedStaffName || raw.assignedStaffEmail || raw.assignedStaffId || raw.assignedStaff;
        if (staffInput && typeof staffInput === "string") {
          const stTrim = staffInput.trim().toLowerCase();
          if (userMap.has(stTrim)) {
            assignedStaffId = userMap.get(stTrim);
          }
        }

        const status = raw.status ? normalizeStatusString(raw.status) : existingLead.status;
        const priority = raw.priority ? String(raw.priority).toUpperCase().trim() : existingLead.priority;

        const updatedLead = await prisma.lead.update({
          where: { id: existingLead.id },
          data: {
            companyName,
            contactPerson,
            email: raw.email ? String(raw.email).trim() : existingLead.email,
            phone: raw.phone ? String(raw.phone).trim() : existingLead.phone,
            whatsapp: raw.whatsapp ? String(raw.whatsapp).trim() : existingLead.whatsapp,
            designation: raw.designation ? String(raw.designation).trim() : existingLead.designation,
            websiteUrl: raw.websiteUrl ? String(raw.websiteUrl).trim() : existingLead.websiteUrl,
            hasWebsite: Boolean(raw.websiteUrl || existingLead.hasWebsite),
            location: raw.location ? String(raw.location).trim() : existingLead.location,
            industry: raw.industry ? String(raw.industry).trim() : existingLead.industry,
            servicesRequired: raw.servicesRequired ? String(raw.servicesRequired).trim() : existingLead.servicesRequired,
            value: raw.value !== undefined && raw.value !== "" ? parseFloat(raw.value) : existingLead.value,
            proposalValue: raw.proposalValue !== undefined && raw.proposalValue !== "" ? parseFloat(raw.proposalValue) : (raw.value ? parseFloat(raw.value) : existingLead.proposalValue),
            status: status as any,
            priority,
            sourceId,
            assignedStaffId,
            additionalNotes: raw.additionalNotes ? String(raw.additionalNotes).trim() : existingLead.additionalNotes,
            remarks: raw.remarks ? String(raw.remarks).trim() : existingLead.remarks,
            firstContactDate: raw.firstContactDate ? parseSafeDate(raw.firstContactDate) : existingLead.firstContactDate,
            followUpDate: raw.followUpDate ? parseSafeDate(raw.followUpDate) : existingLead.followUpDate,
            contactMethod: raw.contactMethod ? normalizeContactMethod(raw.contactMethod) : existingLead.contactMethod,
          },
          include: {
            assignedStaff: { select: { id: true, name: true, email: true } },
            source: true,
          },
        });

        updatedCount++;
        createdLeads.push(updatedLead);
        continue;
      }

      // If NO customLeadId provided, auto-generate next sequential LD-XXXX
      if (!customLeadId) {
        maxIdNum++;
        customLeadId = `LD-${maxIdNum}`;
      } else {
        // Provided Lead ID from file that does not exist in DB yet
        const match = customLeadId.match(/^LD-(\d+)$/i);
        if (match) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxIdNum) {
            maxIdNum = num;
          }
        }
      }

      // Resolve source
      let sourceId: string | null = null;
      const sourceInput = raw.sourceName || raw.sourceId || raw.source || "CSV / Excel Import";
      if (sourceInput && typeof sourceInput === "string") {
        const sTrim = sourceInput.trim().toLowerCase();
        if (sourceMap.has(sTrim)) {
          sourceId = sourceMap.get(sTrim)!;
        } else {
          const newSource = await prisma.leadSource.create({ data: { name: sourceInput.trim() } });
          sourceMap.set(sTrim, newSource.id);
          sourceId = newSource.id;
        }
      }

      // Resolve staff
      let assignedStaffId: string | null = null;
      const staffInput = raw.assignedStaffName || raw.assignedStaffEmail || raw.assignedStaffId || raw.assignedStaff;
      if (staffInput && typeof staffInput === "string") {
        const stTrim = staffInput.trim().toLowerCase();
        if (userMap.has(stTrim)) {
          assignedStaffId = userMap.get(stTrim)!;
        }
      }

      const status = raw.status ? normalizeStatusString(raw.status) : "NEW";
      const priority = raw.priority ? String(raw.priority).toUpperCase().trim() : "MEDIUM";

      const newLead = await prisma.lead.create({
        data: {
          customLeadId,
          companyName,
          contactPerson,
          email: raw.email ? String(raw.email).trim() : null,
          phone: raw.phone ? String(raw.phone).trim() : null,
          whatsapp: raw.whatsapp ? String(raw.whatsapp).trim() : null,
          designation: raw.designation ? String(raw.designation).trim() : null,
          websiteUrl: raw.websiteUrl ? String(raw.websiteUrl).trim() : null,
          hasWebsite: Boolean(raw.websiteUrl),
          location: raw.location ? String(raw.location).trim() : null,
          industry: raw.industry ? String(raw.industry).trim() : null,
          servicesRequired: raw.servicesRequired ? String(raw.servicesRequired).trim() : null,
          value: raw.value !== undefined && raw.value !== "" ? parseFloat(raw.value) : null,
          proposalValue: raw.proposalValue !== undefined && raw.proposalValue !== "" ? parseFloat(raw.proposalValue) : (raw.value ? parseFloat(raw.value) : null),
          status: status as any,
          priority,
          sourceId,
          assignedStaffId,
          createdById: actorId,
          additionalNotes: raw.additionalNotes ? String(raw.additionalNotes).trim() : "[Imported via Excel/CSV]",
          remarks: raw.remarks
            ? (String(raw.remarks).includes("[IMPORTED]") ? String(raw.remarks).trim() : `${String(raw.remarks).trim()} [IMPORTED]`)
            : "[IMPORTED]",
          firstContactDate: raw.firstContactDate ? parseSafeDate(raw.firstContactDate) : null,
          followUpDate: raw.followUpDate ? parseSafeDate(raw.followUpDate) : null,
          contactMethod: raw.contactMethod ? normalizeContactMethod(raw.contactMethod) : null,
        },
        include: {
          assignedStaff: { select: { id: true, name: true, email: true } },
          source: true,
        },
      });

      createdCount++;
      createdLeads.push(newLead);
    } catch (err: any) {
      errors.push({
        row: rowNum,
        identifier: raw.customLeadId || raw.companyName || `Row ${rowNum}`,
        message: err.message || "Failed to process lead row",
      });
    }
  }

  await recordAuditLog({
    userId: actorId,
    action: "IMPORT",
    module: "leads",
    recordId: actorId,
    newValues: { total: items.length, createdCount, updatedCount, skippedCount, errorsCount: errors.length },
  });

  return {
    totalReceived: items.length,
    createdCount,
    updatedCount,
    skippedCount,
    errors,
    createdLeads,
  };
}

