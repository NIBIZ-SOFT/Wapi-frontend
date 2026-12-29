/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Badge } from "@/src/elements/ui/badge";
import { Button } from "@/src/elements/ui/button";
import { Input } from "@/src/elements/ui/input";
import { Label } from "@/src/elements/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/elements/ui/select";
import { Switch } from "@/src/elements/ui/switch";
import { Textarea } from "@/src/elements/ui/textarea";
import { useAppSelector } from "@/src/redux/hooks";
import {
  useGetSipConfigQuery,
  useOutboundSipCallMutation,
  useSyncSipTrunkMutation,
  useUpdateSipConfigMutation,
} from "@/src/redux/api/sipApi";
import { ArrowLeft, Bot, CheckCircle2, Loader2, PhoneCall, PhoneForwarded, Plus, RefreshCw, Save, Server, Trash2, XCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface TransferExtension {
  name: string;
  target_type: "extension" | "phone";
  target: string;
  keywords: string;
  description: string;
  transfer_message: string;
  is_active: boolean;
}

const DEFAULT_EXT: TransferExtension = {
  name: "",
  target_type: "extension",
  target: "",
  keywords: "কাস্টমার কেয়ার, মানুষ, এজেন্ট, support",
  description: "",
  transfer_message: "জি স্যার, আমি আপনাকে আমাদের প্রতিনিধির কাছে ট্রান্সফার করছি—একটু লাইনে থাকুন।",
  is_active: true,
};

const SipConfigPage = () => {
  const router = useRouter();
  const selectedWorkspace = useAppSelector((state: any) => state.workspace?.selectedWorkspace);
  const workspaceId: string | undefined = selectedWorkspace?._id || selectedWorkspace?.id || undefined;

  const { data, isLoading, refetch } = useGetSipConfigQuery(workspaceId);
  const [updateSipConfig, { isLoading: isSaving }] = useUpdateSipConfigMutation();
  const [syncSipTrunk, { isLoading: isSyncing }] = useSyncSipTrunkMutation();
  const [outboundSipCall, { isLoading: isCalling }] = useOutboundSipCallMutation();

  const [enabled, setEnabled] = useState(false);
  const [name, setName] = useState("Primary SIP Trunk");
  const [sipHost, setSipHost] = useState("");
  const [sipPort, setSipPort] = useState(5060);
  const [transport, setTransport] = useState<"TCP" | "UDP" | "TLS">("TCP");
  const [sipUsername, setSipUsername] = useState("");
  const [sipPassword, setSipPassword] = useState("");
  const [inboundNumber, setInboundNumber] = useState("");
  const [aiExtension, setAiExtension] = useState("1000");
  const [callAgentId, setCallAgentId] = useState("");
  const [extensions, setExtensions] = useState<TransferExtension[]>([]);
  const [testNumber, setTestNumber] = useState("");

  useEffect(() => {
    const cfg = data?.data?.config;
    if (!cfg) return;
    setEnabled(Boolean(cfg.enabled));
    setName(cfg.name || "Primary SIP Trunk");
    setSipHost(cfg.sip_host || "");
    setSipPort(Number(cfg.sip_port) || 5060);
    setTransport(cfg.transport || "TCP");
    setSipUsername(cfg.sip_username || "");
    setSipPassword(cfg.sip_password || "");
    setInboundNumber(cfg.inbound_number || "");
    setAiExtension(cfg.ai_extension || "1000");
    setCallAgentId(cfg.call_agent_id?._id || cfg.call_agent_id || "");
    setExtensions(
      (cfg.transfer_extensions || []).map((e: any) => ({
        name: e.name || "",
        target_type: e.target_type === "phone" ? "phone" : "extension",
        target: e.target || "",
        keywords: Array.isArray(e.keywords) ? e.keywords.join(", ") : e.keywords || "",
        description: e.description || "",
        transfer_message: e.transfer_message || DEFAULT_EXT.transfer_message,
        is_active: e.is_active !== false,
      }))
    );
  }, [data]);

  const agents = data?.data?.agents || [];
  const livekit = data?.data?.livekit || { online: false };
  const syncStatus = data?.data?.config?.sync_status || "unsynced";

  const handleSave = async () => {
    try {
      await updateSipConfig({
        workspace_id: workspaceId || null,
        enabled,
        name,
        sip_host: sipHost,
        sip_port: Number(sipPort) || 5060,
        transport,
        sip_username: sipUsername,
        sip_password: sipPassword,
        inbound_number: inboundNumber,
        ai_extension: aiExtension,
        call_agent_id: callAgentId || null,
        transfer_extensions: extensions.map((e) => ({
          ...e,
          keywords: e.keywords.split(",").map((k) => k.trim()).filter(Boolean),
        })),
      }).unwrap();
      toast.success("SIP / PBX configuration saved!");
      refetch();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to save SIP configuration");
    }
  };

  const handleSync = async () => {
    try {
      await handleSave();
      const res = await syncSipTrunk({ workspace_id: workspaceId || null }).unwrap();
      toast.success(res?.message || "SIP trunk synced with LiveKit PBX!");
      refetch();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to sync SIP trunk");
      refetch();
    }
  };

  const handleTestCall = async () => {
    if (!testNumber.trim()) {
      toast.error("Please enter a phone number or extension to call");
      return;
    }
    try {
      const res = await outboundSipCall({
        to_number: testNumber.trim(),
        workspace_id: workspaceId || null,
      }).unwrap();
      toast.success(res?.message || "Calling...");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to initiate outbound SIP call");
    }
  };

  const updateExt = (idx: number, patch: Partial<TransferExtension>) => {
    setExtensions((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="p-4 sm:p-6 space-y-6 bg-(--page-body-bg) dark:bg-(--dark-body)"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-lg bg-white dark:bg-(--card-color) border border-slate-200 dark:border-(--card-border-color)">
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <Server className="text-primary" size={22} />
              SIP / PBX Voice Setup
            </h1>
            <p className="text-sm text-muted-foreground">
              Connect any SIP/PBX trunk to your centralized Gemini 4 Live AI brain with dynamic extension & mobile call forwarding.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={livekit.online ? "bg-emerald-50 text-emerald-700 border-emerald-200 gap-1" : "bg-red-50 text-red-700 border-red-200 gap-1"}>
            {livekit.online ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
            LiveKit SIP: {livekit.online ? "Online" : "Offline"}
          </Badge>
          <Badge variant="outline" className={syncStatus === "synced" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-amber-50 text-amber-700 border-amber-200"}>
            Trunk: {syncStatus}
          </Badge>
          <Button onClick={handleSave} disabled={isSaving || isLoading} variant="outline" className="gap-2 rounded-lg">
            {isSaving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            Save
          </Button>
          <Button onClick={handleSync} disabled={isSyncing || isLoading} className="gap-2 rounded-lg bg-primary text-white">
            {isSyncing ? <Loader2 size={15} className="animate-spin" /> : <RefreshCw size={15} />}
            Save & Sync PBX
          </Button>
        </div>
      </div>

      {/* Trunk Credentials */}
      <div className="bg-white dark:bg-(--card-color) rounded-xl border border-slate-200/70 dark:border-(--card-border-color) p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-(--card-border-color) pb-4">
          <div className="flex items-center gap-2.5">
            <Bot className="text-primary" size={18} />
            <div>
              <h2 className="font-bold text-base">SIP Trunk & Central AI Brain</h2>
              <p className="text-xs text-slate-500">Incoming calls land on the AI extension first using your unified WhatsApp + Call memory.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs font-semibold">Enabled</Label>
            <Switch checked={enabled} onCheckedChange={setEnabled} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Trunk Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Primary SIP Trunk" className="h-10 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">SIP Host / Domain</Label>
            <Input value={sipHost} onChange={(e) => setSipHost(e.target.value)} placeholder="nibizsoft.bditzone.com" className="h-10 rounded-lg font-mono text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Port</Label>
              <Input type="number" value={sipPort} onChange={(e) => setSipPort(Number(e.target.value) || 5060)} className="h-10 rounded-lg" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Transport</Label>
              <Select value={transport} onValueChange={(v) => setTransport(v as "TCP" | "UDP" | "TLS")}>
                <SelectTrigger className="h-10 rounded-lg"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="TCP">TCP</SelectItem>
                  <SelectItem value="UDP">UDP</SelectItem>
                  <SelectItem value="TLS">TLS</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">SIP Username</Label>
            <Input value={sipUsername} onChange={(e) => setSipUsername(e.target.value)} placeholder="SIP user / number" className="h-10 rounded-lg font-mono text-sm" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">SIP Password</Label>
            <Input type="password" value={sipPassword} onChange={(e) => setSipPassword(e.target.value)} placeholder="••••••••" className="h-10 rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Inbound DID Number</Label>
            <Input value={inboundNumber} onChange={(e) => setInboundNumber(e.target.value)} placeholder="096..." className="h-10 rounded-lg font-mono text-sm" />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">AI Receiving Extension</Label>
            <Input value={aiExtension} onChange={(e) => setAiExtension(e.target.value)} placeholder="1000" className="h-10 rounded-lg font-mono text-sm" />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label className="text-xs font-semibold">Linked Central AI Call Agent (Gemini 4 Live Brain)</Label>
            <Select value={callAgentId || "none"} onValueChange={(v) => setCallAgentId(v === "none" ? "" : v)}>
              <SelectTrigger className="h-10 rounded-lg"><SelectValue placeholder="Select AI Call Agent" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Select an AI Call Agent...</SelectItem>
                {agents.map((a: any) => (
                  <SelectItem key={a._id} value={a._id}>
                    {a.name} ({a.ai_config?.model_id || "gemini-4-live"})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Dynamic Forwarding Extensions */}
      <div className="bg-white dark:bg-(--card-color) rounded-xl border border-slate-200/70 dark:border-(--card-border-color) p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-(--card-border-color) pb-4">
          <div className="flex items-center gap-2.5">
            <PhoneForwarded className="text-primary" size={18} />
            <div>
              <h2 className="font-bold text-base">Dynamic Call Forwarding Extensions</h2>
              <p className="text-xs text-slate-500">Forward callers to internal PBX extensions (101, 102) OR external mobile numbers (017...) on demand.</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setExtensions((prev) => [...prev, { ...DEFAULT_EXT }])} className="gap-1.5 rounded-lg">
            <Plus size={15} /> Add Extension
          </Button>
        </div>

        <AnimatePresence initial={false}>
          {extensions.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-8">
              No forwarding extensions yet. Click &ldquo;Add Extension&rdquo; to add Customer Care, Sales, or mobile forwarding rules.
            </p>
          ) : (
            <div className="space-y-4">
              {extensions.map((ext, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 rounded-lg border border-slate-200/80 dark:border-(--card-border-color) bg-slate-50/50 dark:bg-(--page-body-bg)/50 space-y-3"
                >
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold">Department / Label</Label>
                      <Input value={ext.name} onChange={(e) => updateExt(idx, { name: e.target.value })} placeholder="Customer Care" className="h-9 bg-white dark:bg-(--card-color)" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold">Forward Type</Label>
                      <Select value={ext.target_type} onValueChange={(v) => updateExt(idx, { target_type: v as "extension" | "phone" })}>
                        <SelectTrigger className="h-9 bg-white dark:bg-(--card-color)"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="extension">Internal PBX Extension</SelectItem>
                          <SelectItem value="phone">External Mobile Number</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold">{ext.target_type === "phone" ? "Mobile Number" : "Extension Number"}</Label>
                      <Input value={ext.target} onChange={(e) => updateExt(idx, { target: e.target.value })} placeholder={ext.target_type === "phone" ? "01712345678" : "101"} className="h-9 font-mono bg-white dark:bg-(--card-color)" />
                    </div>
                    <div className="flex items-end justify-between gap-2">
                      <div className="flex items-center gap-2 pb-1.5">
                        <Switch checked={ext.is_active} onCheckedChange={(v) => updateExt(idx, { is_active: v })} />
                        <span className="text-xs text-slate-600 dark:text-slate-300">Active</span>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setExtensions((prev) => prev.filter((_, i) => i !== idx))} className="text-red-500 hover:bg-red-50">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold">Trigger Keywords (comma separated)</Label>
                      <Input value={ext.keywords} onChange={(e) => updateExt(idx, { keywords: e.target.value })} placeholder="কাস্টমার কেয়ার, মানুষ, support" className="h-9 bg-white dark:bg-(--card-color)" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold">Spoken Message Before Transfer</Label>
                      <Textarea rows={1} value={ext.transfer_message} onChange={(e) => updateExt(idx, { transfer_message: e.target.value })} className="min-h-9 py-1.5 bg-white dark:bg-(--card-color) text-xs" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Outbound Test Dialer */}
      <div className="bg-white dark:bg-(--card-color) rounded-xl border border-slate-200/70 dark:border-(--card-border-color) p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 flex-1">
          <Label className="text-xs font-semibold flex items-center gap-1.5">
            <PhoneCall size={14} className="text-primary" /> Quick Test Outbound SIP Call
          </Label>
          <Input value={testNumber} onChange={(e) => setTestNumber(e.target.value)} placeholder="Enter phone number (017...) or PBX extension (101)" className="h-10 max-w-md rounded-lg font-mono" />
        </div>
        <Button onClick={handleTestCall} disabled={isCalling || syncStatus !== "synced"} className="gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white h-10 px-6">
          {isCalling ? <Loader2 size={15} className="animate-spin" /> : <PhoneCall size={15} />}
          Call Now
        </Button>
      </div>
    </motion.div>
  );
};

export default SipConfigPage;
