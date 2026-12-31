/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Badge } from "@/src/elements/ui/badge";
import { Button } from "@/src/elements/ui/button";
import { useGetCallLogsQuery } from "@/src/redux/api/whatsappCallingApi";
import { useAppSelector } from "@/src/redux/hooks";
import CommonHeader from "@/src/shared/CommonHeader";
import { DataTable } from "@/src/shared/DataTable";
import { Column } from "@/src/types/shared";
import { CallLog } from "@/src/types/whatsappCalling";
import { formatDateTime } from "@/src/utils";
import { maskSensitiveData } from "@/src/utils/masking";
import { Calendar, Clock, FileText, Mic, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import CallLogDetailModal from "./CallLogDetailModal";

const CallLogList = () => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const agentId = searchParams.get("agentId");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const { is_demo_mode } = useAppSelector((state) => state.setting);

  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"recording" | "transcript">("recording");
  const [selectedLogId, setSelectedLogId] = useState<string>("");

  const openModal = (id: string, type: "recording" | "transcript") => {
    setSelectedLogId(id);
    setModalType(type);
    setDetailModalOpen(true);
  };

  const {
    data: logsResult,
    isLoading,
    refetch,
    isFetching,
  } = useGetCallLogsQuery({
    page,
    limit,
    agentId: agentId || undefined,
    search: searchTerm,
  });

  const logs: CallLog[] = logsResult?.data || [];
  const totalCount = logsResult?.pagination?.totalItems || logs.length;

  const columns: Column<CallLog>[] = [
    {
      header: "Caller / Contact",
      cell: (row: any) => {
        const rawPhone =
          row.contact_id?.phone_number ||
          row.metadata?.to_number ||
          row.metadata?.caller_number ||
          row.phone_number_id ||
          "Unknown";
        const displayName = row.contact_id?.name || row.metadata?.contact_name || "";
        return (
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-50 dark:bg-slate-800 rounded-md shrink-0">
              <User size={14} className="text-primary" />
            </div>
            <div className="min-w-0">
              {displayName && (
                <div className="font-semibold text-sm text-slate-800 dark:text-white truncate max-w-[180px]">
                  {displayName}
                </div>
              )}
              <div className="font-mono text-xs text-slate-500">
                {maskSensitiveData(String(rawPhone), "phone", is_demo_mode)}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      header: "Agent / Channel",
      cell: (row: any) => (
        <div className="flex items-center gap-2">
          <span className="text-sm">{row.agent_id?.name || "Call Agent"}</span>
          <Badge
            variant="outline"
            className={
              row.channel === "sip"
                ? "text-[10px] uppercase bg-emerald-50 text-primary border-emerald-200"
                : "text-[10px] uppercase bg-slate-50 text-slate-600 border-slate-200"
            }
          >
            {row.channel || "whatsapp"}
          </Badge>
        </div>
      ),
    },
    {
      header: "Call Type",
      cell: (row) => <span className="text-sm capitalize">{row.call_type}</span>,
    },
    {
      header: "Status",
      cell: (row) => (
        <Badge variant="outline" className={cn("capitalize", row.status === "completed" ? "bg-emerald-50 text-primary border-primary/50" : "bg-amber-50 text-amber-600 border-amber-100")}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: "Duration",
      cell: (row) => (
        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
          <Clock size={14} />
          {row.duration}s
        </div>
      ),
    },
    {
      header: "Timestamp",
      cell: (row) => (
        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
          <Calendar size={14} />
          {formatDateTime(row.created_at)}
        </div>
      ),
    },
    {
      header: "Recording & Transcript",
      cell: (row: any) => {
        const hasRec = Boolean(row.recording_url) || (row.recordings?.agent?.length || 0) + (row.recordings?.user?.length || 0) > 0;
        return (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className={`h-8 px-2.5 text-xs font-semibold border-none ${
                hasRec
                  ? "bg-primary/10 text-primary hover:bg-primary hover:text-white"
                  : "text-slate-400 hover:text-primary hover:bg-primary/5"
              }`}
              onClick={() => openModal(row._id, "recording")}
              title="Play / Download Recording"
            >
              <Mic size={14} className="mr-1" />
              {hasRec ? "Listen" : "Audio"}
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 text-slate-500 hover:text-primary hover:bg-primary/5 border-none" onClick={() => openModal(row._id, "transcript")} title="Transcript">
              <FileText size={14} />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-4 pt-0! bg-(--page-body-bg) dark:bg-(--dark-body) sm:p-6 space-y-8 animate-in fade-in duration-500">
      <CommonHeader backBtn title={t("ai_call_logs_page_title")} description={t("ai_call_logs_page_description")} onSearch={setSearchTerm} searchTerm={searchTerm} onRefresh={refetch} isLoading={isLoading} />

      <div className="bg-white dark:bg-(--card-color) rounded-xl border border-slate-200/60 dark:border-(--card-border-color) shadow-sm overflow-hidden mt-8">
        <DataTable data={logs} columns={columns} isLoading={isLoading} isFetching={isFetching} totalCount={totalCount} page={page} limit={limit} onPageChange={setPage} onLimitChange={setLimit} getRowId={(item) => item._id} emptyMessage="No call logs found." />
      </div>

      <CallLogDetailModal isOpen={detailModalOpen} onClose={() => setDetailModalOpen(false)} callLogId={selectedLogId} type={modalType} />
    </div>
  );
};

// Helper for class names
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export default CallLogList;
