/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/src/elements/ui/button";
import { useGetActiveSipExtensionQuery, useStartWebSipCallMutation } from "@/src/redux/api/sipApi";
import { useAppSelector } from "@/src/redux/hooks";
import { Loader2, PhoneCall, PhoneOff, Radio } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface SipCallButtonProps {
  phoneNumber: string;
  contactName?: string;
  contactId?: string | null;
}

const SipCallButton = ({ phoneNumber, contactName, contactId }: SipCallButtonProps) => {
  const selectedWorkspace = useAppSelector((state: any) => state.workspace?.selectedWorkspace);
  const workspaceId: string | undefined = selectedWorkspace?._id || selectedWorkspace?.id || undefined;

  const { data: extRes } = useGetActiveSipExtensionQuery(workspaceId, { skip: !phoneNumber });
  const [startWebSipCall, { isLoading }] = useStartWebSipCallMutation();

  const [activeCall, setActiveCall] = useState<{
    room_name: string;
    from_extension: string;
    to_number: string;
  } | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!activeCall) {
      setElapsedSec(0);
      return;
    }
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [activeCall]);

  const sipInfo = extRes?.data;
  const isSipReady = Boolean(sipInfo?.enabled);
  const defaultExt = sipInfo?.extension || "100";

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSipCall = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!phoneNumber) return;

    try {
      const res = await startWebSipCall({
        to_number: phoneNumber,
        contact_name: contactName,
        contact_id: contactId || null,
        workspace_id: workspaceId || null,
      }).unwrap();

      setActiveCall({
        room_name: res.data.room_name,
        from_extension: res.data.from_extension,
        to_number: res.data.to_number,
      });
      toast.success(`SIP Call connected from Ext ${res.data.from_extension} → ${res.data.to_number}`);
    } catch (err: any) {
      toast.error(err?.data?.message || "Could not start SIP Web Call. Check your SIP settings in Call Agent → Step 5.");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleSipCall}
        disabled={isLoading}
        title={isSipReady ? `SIP Web Call via Ext ${defaultExt} → ${phoneNumber}` : "SIP Web Call (configure in Call Agent → Step 5)"}
        className="flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all shrink-0 cursor-pointer disabled:opacity-60"
      >
        {isLoading ? <Loader2 size={12} className="animate-spin" /> : <PhoneCall size={12} />}
        <span className="hidden sm:inline">SIP{isSipReady ? ` (${defaultExt})` : ""}</span>
      </button>

      <AnimatePresence>
        {activeCall && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-6 right-6 z-50 w-80 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700 p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Radio size={18} className="animate-pulse" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{contactName || activeCall.to_number}</p>
                <p className="text-[11px] text-slate-400 font-mono">
                  Ext {activeCall.from_extension} • {formatTimer(elapsedSec)}
                </p>
              </div>
            </div>
            <Button
              size="icon"
              variant="destructive"
              onClick={() => setActiveCall(null)}
              className="h-9 w-9 rounded-full shrink-0"
              title="End Call"
            >
              <PhoneOff size={16} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SipCallButton;
