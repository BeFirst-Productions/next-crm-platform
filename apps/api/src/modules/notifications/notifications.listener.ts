import { appEvents, UserEventPayload, LeadCreatedPayload, LeadStatusChangedPayload } from "@/common/events/app-events";
import { AppEvent } from "@/common/events/event-names";
import { createNotificationAndEmit } from "@/modules/notifications/notifications.service";
import { logger } from "@/config/logger";
import { prisma } from "@/lib/prisma";

/**
 * Registers all application domain event listeners.
 * Implements business notification rules & routing.
 */
export function registerNotificationListeners(): void {
  logger.info("  ↳ Registering real-time notification event listeners...");

  // ─── Case 1: Sales Staff Login Notification ──────────────────────────────────
  appEvents.onEvent<UserEventPayload>(AppEvent.USER_LOGIN, async (payload) => {
    try {
      if (payload.user.role === "SALES_STAFF") {
        await createNotificationAndEmit({
          targetRole: "SUPER_ADMIN",
          type: "SYSTEM",
          title: "Sales Staff Signed In",
          message: `${payload.user.name} (${payload.user.email}) logged into the CRM system.`,
        });
      }
    } catch (err) {
      logger.error({ err }, "Error processing USER_LOGIN notification");
    }
  });

  // ─── Case 1b: Sales Staff Logout Notification ────────────────────────────────
  appEvents.onEvent<UserEventPayload>(AppEvent.USER_LOGOUT, async (payload) => {
    try {
      if (payload.user.role === "SALES_STAFF") {
        await createNotificationAndEmit({
          targetRole: "SUPER_ADMIN",
          type: "SYSTEM",
          title: "Sales Staff Signed Out",
          message: `${payload.user.name} (${payload.user.email}) logged out of the CRM system.`,
        });
      }
    } catch (err) {
      logger.error({ err }, "Error processing USER_LOGOUT notification");
    }
  });

  // ─── Case 2: Lead Created by Sales Staff (Filtered out Marketing) ───────────
  appEvents.onEvent<LeadCreatedPayload>(AppEvent.LEAD_CREATED, async (payload) => {
    try {
      if (payload.creator.role === "SALES_STAFF") {
        const leadName = payload.lead.companyName
          ? `${payload.lead.companyName} (${payload.lead.contactName})`
          : payload.lead.contactName;

        await createNotificationAndEmit({
          targetRole: "SUPER_ADMIN",
          type: "NEW_LEAD_ASSIGNED",
          title: "New Lead Added by Sales Staff",
          message: `Sales Staff ${payload.creator.name} created lead "${leadName}".`,
          referenceType: "lead",
          referenceId: payload.lead.id,
        });
      }
    } catch (err) {
      logger.error({ err }, "Error processing LEAD_CREATED notification");
    }
  });

  // ─── Case 3: Lead Status Changed / Converted to Client ───────────────────────
  appEvents.onEvent<LeadStatusChangedPayload>(AppEvent.LEAD_STATUS_CHANGED, async (payload) => {
    try {
      const isConverted =
        payload.newStatus === "CLIENT" ||
        payload.newStatus === "CONTRACT_SIGNED" ||
        payload.newStatus === "APPROVED";

      if (isConverted) {
        const leadName = payload.lead.companyName
          ? `${payload.lead.companyName} (${payload.lead.contactName})`
          : payload.lead.contactName;

        let clientId = payload.clientId;
        if (!clientId) {
          const client = await prisma.client.findFirst({
            where: { leadId: payload.lead.id },
            select: { id: true },
          });
          clientId = client?.id;
        }

        await createNotificationAndEmit({
          targetRole: "SUPER_ADMIN",
          type: "CONTRACT_SIGNED",
          title: "Lead Converted to Client! 🎉",
          message: `Lead "${leadName}" was converted to Client by ${payload.actor.name}.`,
          referenceType: "client",
          referenceId: clientId || payload.lead.id,
        });
      }
    } catch (err) {
      logger.error({ err }, "Error processing LEAD_STATUS_CHANGED notification");
    }
  });

  // ─── Case 4: Proposals Submitted / Approved ──────────────────────────────────
  appEvents.onEvent<Record<string, unknown>>(AppEvent.PROPOSAL_SUBMITTED, async (payload) => {
    try {
      const proposalNumber = (payload.proposalNumber as string) || "Proposal";
      const title = (payload.title as string) || proposalNumber;
      await createNotificationAndEmit({
        targetRole: "SUPER_ADMIN",
        type: "PROPOSAL_SUBMITTED",
        title: "Proposal Submitted for Review",
        message: `Proposal "${title}" has been submitted.`,
        referenceType: "proposal",
        referenceId: (payload.id as string) || undefined,
      });
    } catch (err) {
      logger.error({ err }, "Error processing PROPOSAL_SUBMITTED notification");
    }
  });

  appEvents.onEvent<Record<string, unknown>>(AppEvent.PROPOSAL_APPROVED, async (payload) => {
    try {
      const proposalNumber = (payload.proposalNumber as string) || "Proposal";
      const staffId = payload.salesStaffId as string | undefined;
      if (staffId) {
        await createNotificationAndEmit({
          userId: staffId,
          type: "PROPOSAL_APPROVED",
          title: "Proposal Approved! 🎉",
          message: `Your proposal "${proposalNumber}" has been approved.`,
          referenceType: "proposal",
          referenceId: (payload.id as string) || undefined,
        });
      }
    } catch (err) {
      logger.error({ err }, "Error processing PROPOSAL_APPROVED notification");
    }
  });

  // ─── Case 5: Invoices Generated & Payments Received ─────────────────────────
  appEvents.onEvent<Record<string, unknown>>(AppEvent.INVOICE_GENERATED, async (payload) => {
    try {
      const invoiceNumber = (payload.invoiceNumber as string) || "Invoice";
      await createNotificationAndEmit({
        targetRole: "SUPER_ADMIN",
        type: "INVOICE_GENERATED",
        title: "New Invoice Issued",
        message: `Invoice #${invoiceNumber} has been generated.`,
        referenceType: "invoice",
        referenceId: (payload.id as string) || undefined,
      });
    } catch (err) {
      logger.error({ err }, "Error processing INVOICE_GENERATED notification");
    }
  });

  appEvents.onEvent<Record<string, unknown>>(AppEvent.PAYMENT_RECEIVED, async (payload) => {
    try {
      const amount = payload.amount ? `$${payload.amount}` : "payment";
      const clientName = (payload.clientName as string) || "Client";
      await createNotificationAndEmit({
        targetRole: "SUPER_ADMIN",
        type: "PAYMENT_RECEIVED",
        title: "Payment Received! 💰",
        message: `Received ${amount} from ${clientName}.`,
        referenceType: "invoice",
        referenceId: (payload.invoiceId as string) || undefined,
      });
    } catch (err) {
      logger.error({ err }, "Error processing PAYMENT_RECEIVED notification");
    }
  });
}
