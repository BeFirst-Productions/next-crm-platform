"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { LeadEditorForm } from "@/components/leads/LeadEditorForm";
import { fetchLeadById } from "@/lib/leads-api";
import type { LeadDto } from "@next-digital-crm/shared-types";
import { RefreshCw, AlertCircle, ArrowLeft } from "lucide-react";

export default function EditLeadPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params.id[0] : "";

  const [lead, setLead] = React.useState<LeadDto | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!id) return;

    let isMounted = true;
    async function loadLead() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchLeadById(id);
        if (isMounted) {
          setLead(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || "Failed to load lead details.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadLead();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-6 h-6 text-blue-500 animate-spin" />
        <span className="text-xs text-slate-400 font-medium">
          Loading lead record details...
        </span>
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="max-w-md mx-auto my-16 p-6 rounded-2xl bg-[#0b1424] border border-[#162544] text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-semibold text-white">Lead Not Found</h2>
        <p className="text-xs text-slate-400">{error || "Could not retrieve the requested lead."}</p>
        <button
          onClick={() => router.push("/dashboard/leads")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Leads</span>
        </button>
      </div>
    );
  }

  return <LeadEditorForm mode="edit" initialLead={lead} />;
}
