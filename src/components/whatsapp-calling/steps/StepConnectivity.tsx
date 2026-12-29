/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Badge } from "@/src/elements/ui/badge";
import { Button } from "@/src/elements/ui/button";
import { Input } from "@/src/elements/ui/input";
import { Label } from "@/src/elements/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/elements/ui/select";
import { Switch } from "@/src/elements/ui/switch";
import { Textarea } from "@/src/elements/ui/textarea";
import { cn } from "@/src/lib/utils";
import { useFormikContext } from "formik";
import { History, PhoneForwarded, PhoneOff, Plus, Server, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";

const DEFAULT_TRANSFER_EXT = {
  name: "",
  target_type: "extension" as "extension" | "phone",
  target: "",
  keywords: ["কাস্টমার কেয়ার", "মানুষ", "এজেন্ট", "support"],
  transfer_message: "জি স্যার, আমি আপনাকে আমাদের প্রতিনিধির কাছে ট্রান্সফার করছি—একটু লাইনে থাকুন।",
  is_active: true,
};

const StepConnectivity = () => {
  const { t } = useTranslation();
  const { values, setFieldValue, getFieldProps } = useFormikContext<any>();

  const stepConnectivityList = [
    { title: t("agent_side", "Agent Side"), desc: t("record_assistant_voice", "Record assistant voice"), path: "recording_config.enable_agent_recording" },
    { title: t("user_side", "User Side"), desc: t("record_caller_voice", "Record caller voice"), path: "recording_config.enable_user_recording" },
    { title: t("auto_logging", "Auto Logging"), desc: t("ai_transcription", "AI Transcription"), path: "recording_config.enable_transcription" },
  ];

  const addKeyword = (path: string, keyword: string) => {
    if (!keyword.trim()) return;
    const current = getFieldProps(path).value || [];
    if (!current.includes(keyword.trim())) {
      setFieldValue(path, [...current, keyword.trim()]);
    }
  };

  const removeKeyword = (path: string, index: number) => {
    const current = [...(getFieldProps(path).value || [])];
    current.splice(index, 1);
    setFieldValue(path, current);
  };

  const sip = values.sip_config || {
    enabled: false,
    sip_host: "",
    sip_port: 5060,
    transport: "TCP",
    sip_username: "",
    sip_password: "",
    inbound_number: "",
    ai_extension: "100",
    transfer_extensions: [],
  };

  const transferExts = Array.isArray(sip.transfer_extensions) ? sip.transfer_extensions : [];

  const updateSipExt = (idx: number, patch: Record<string, any>) => {
    const next = transferExts.map((item: any, i: number) => (i === idx ? { ...item, ...patch } : item));
    setFieldValue("sip_config.transfer_extensions", next);
  };

  return (
    <div className="mx-auto space-y-10 animate-in slide-in-from-right-4 duration-300">
      {/* Recording Configuration */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-semibold text-lg">
            <History size={22} />
            <span>{t("recording_configuration", "Recording Configuration")}</span>
          </div>
          <p className="text-sm text-muted-foreground">{t("manage_call_data_desc", "Manage how call data and audio are preserved.")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stepConnectivityList.map((item, i) => (
            <div key={i} className="flex flex-col sm:p-5 p-4 bg-slate-50/50 dark:bg-(--card-color) rounded-lg border border-slate-100 dark:border-(--card-border-color) space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-sm font-bold">{item.title}</span>
                  <p className="text-sm text-slate-500 font-medium tracking-tighter">{item.desc}</p>
                </div>
                <Switch checked={getFieldProps(item.path).value} onCheckedChange={(val) => setFieldValue(item.path, val)} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SIP / PBX Connectivity (Embedded right inside Agent Step 5) */}
      <div className="space-y-6 pt-2 border-t border-slate-100 dark:border-(--card-border-color)">
        <div className="flex items-center justify-between pt-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary font-semibold text-lg">
              <Server size={22} />
              <span>{t("sip_pbx_connectivity", "SIP / PBX Connectivity")}</span>
              <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20 uppercase">
                Same AI Brain
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {t("sip_pbx_desc", "Use this exact same agent, voice, and memory for SIP/PBX phone calls with dynamic extension & mobile call forwarding.")}
            </p>
          </div>
          <Switch checked={Boolean(sip.enabled)} onCheckedChange={(val) => setFieldValue("sip_config.enabled", val)} />
        </div>

        <AnimatePresence initial={false}>
          {sip.enabled ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-6 sm:p-6 p-4 bg-slate-50/60 dark:bg-(--card-color) border border-slate-200/80 dark:border-(--card-border-color) rounded-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">SIP Host / Domain</Label>
                    <Input
                      placeholder="nibizsoft.bditzone.com"
                      value={sip.sip_host || ""}
                      onChange={(e) => setFieldValue("sip_config.sip_host", e.target.value)}
                      className="h-10 rounded-lg font-mono text-sm bg-white dark:bg-(--page-body-bg)"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">Port</Label>
                      <Input
                        type="number"
                        value={sip.sip_port || 5060}
                        onChange={(e) => setFieldValue("sip_config.sip_port", Number(e.target.value) || 5060)}
                        className="h-10 rounded-lg bg-white dark:bg-(--page-body-bg)"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold">Transport</Label>
                      <Select value={sip.transport || "TCP"} onValueChange={(v) => setFieldValue("sip_config.transport", v)}>
                        <SelectTrigger className="h-10 rounded-lg bg-white dark:bg-(--page-body-bg)">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TCP">TCP</SelectItem>
                          <SelectItem value="UDP">UDP</SelectItem>
                          <SelectItem value="TLS">TLS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Inbound DID Number</Label>
                    <Input
                      placeholder="+8809649702007"
                      value={sip.inbound_number || ""}
                      onChange={(e) => setFieldValue("sip_config.inbound_number", e.target.value)}
                      className="h-10 rounded-lg font-mono text-sm bg-white dark:bg-(--page-body-bg)"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">SIP Username</Label>
                    <Input
                      placeholder="100"
                      value={sip.sip_username || ""}
                      onChange={(e) => setFieldValue("sip_config.sip_username", e.target.value)}
                      className="h-10 rounded-lg font-mono text-sm bg-white dark:bg-(--page-body-bg)"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">SIP Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter SIP password"
                      value={sip.sip_password || ""}
                      onChange={(e) => setFieldValue("sip_config.sip_password", e.target.value)}
                      className="h-10 rounded-lg bg-white dark:bg-(--page-body-bg)"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">AI Receiving Extension</Label>
                    <Input
                      placeholder="100"
                      value={sip.ai_extension || ""}
                      onChange={(e) => setFieldValue("sip_config.ai_extension", e.target.value)}
                      className="h-10 rounded-lg font-mono text-sm bg-white dark:bg-(--page-body-bg)"
                    />
                  </div>
                </div>

                {/* Dynamic Call Forwarding Extensions */}
                <div className="space-y-3 pt-4 border-t border-slate-200/70 dark:border-(--card-border-color)">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PhoneForwarded size={16} className="text-primary" />
                      <span className="text-sm font-bold">Call Forwarding Extensions (Internal PBX / External Mobile)</span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setFieldValue("sip_config.transfer_extensions", [...transferExts, { ...DEFAULT_TRANSFER_EXT }])}
                      className="gap-1.5 rounded-lg bg-white dark:bg-(--page-body-bg)"
                    >
                      <Plus size={14} /> Add Extension
                    </Button>
                  </div>

                  {transferExts.length === 0 ? (
                    <p className="text-xs text-slate-400 italic py-4 text-center border border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                      No forwarding extensions added yet. Click &ldquo;Add Extension&rdquo; to forward callers to Customer Care, Sales, or a mobile number.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {transferExts.map((ext: any, idx: number) => (
                        <div key={idx} className="p-4 rounded-lg bg-white dark:bg-(--page-body-bg) border border-slate-200/80 dark:border-(--card-border-color) space-y-3">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            <div className="space-y-1">
                              <Label className="text-[11px] font-semibold">Department / Label</Label>
                              <Input
                                placeholder="Customer Care"
                                value={ext.name || ""}
                                onChange={(e) => updateSipExt(idx, { name: e.target.value })}
                                className="h-9"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[11px] font-semibold">Forward Type</Label>
                              <Select value={ext.target_type || "extension"} onValueChange={(v) => updateSipExt(idx, { target_type: v })}>
                                <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="extension">Internal PBX Extension</SelectItem>
                                  <SelectItem value="phone">External Mobile Number</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[11px] font-semibold">{ext.target_type === "phone" ? "Mobile Number" : "Extension Number"}</Label>
                              <Input
                                placeholder={ext.target_type === "phone" ? "01712345678" : "101"}
                                value={ext.target || ""}
                                onChange={(e) => updateSipExt(idx, { target: e.target.value })}
                                className="h-9 font-mono"
                              />
                            </div>
                            <div className="flex items-end justify-between gap-2">
                              <div className="flex items-center gap-2 pb-1.5">
                                <Switch checked={ext.is_active !== false} onCheckedChange={(v) => updateSipExt(idx, { is_active: v })} />
                                <span className="text-xs text-slate-500">Active</span>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => setFieldValue("sip_config.transfer_extensions", transferExts.filter((_: any, i: number) => i !== idx))}
                                className="text-red-500 hover:bg-red-50"
                              >
                                <Trash2 size={15} />
                              </Button>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <Label className="text-[11px] font-semibold">Trigger Keywords (comma separated)</Label>
                              <Input
                                placeholder="কাস্টমার কেয়ার, মানুষ, support"
                                value={Array.isArray(ext.keywords) ? ext.keywords.join(", ") : ext.keywords || ""}
                                onChange={(e) =>
                                  updateSipExt(idx, {
                                    keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean),
                                  })
                                }
                                className="h-9 text-xs"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[11px] font-semibold">Spoken Message Before Transfer</Label>
                              <Textarea
                                rows={1}
                                value={ext.transfer_message || ""}
                                onChange={(e) => updateSipExt(idx, { transfer_message: e.target.value })}
                                className="min-h-9 py-1.5 text-xs"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-8 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg text-center"
            >
              <p className="text-sm text-slate-400 font-medium italic">
                {t("sip_disabled_desc", "SIP / PBX calling is disabled for this agent. Enable the toggle above to connect a SIP trunk and forwarding extensions.")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hangup Behavior */}
      <div className="space-y-6 pt-2 border-t border-slate-100 dark:border-(--card-border-color)">
        <div className="flex items-center justify-between pt-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-red-500 font-semibold text-lg">
              <PhoneOff size={22} />
              <span>{t("hangup_behavior", "Hangup Behavior")}</span>
            </div>
            <p className="text-sm text-muted-foreground">{t("automate_conclude_conversation_desc", "Automate when the agent should conclude the conversation.")}</p>
          </div>
          <Switch checked={values.hangup_config.enabled} onCheckedChange={(val) => setFieldValue("hangup_config.enabled", val)} />
        </div>

        {values.hangup_config.enabled ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:p-6 p-4 bg-red-50/30 dark:bg-red-950/10 border border-red-100 dark:border-red-900/50 rounded-lg animate-in zoom-in-95 duration-300">
            <div className="space-y-3">
              <Label className="text-sm font-semibold">{t("exit_keywords", "Exit Keywords")}</Label>
              <div className={cn("min-h-12 p-2.5 rounded-lg border transition-all flex flex-wrap gap-2 items-center cursor-text bg-white dark:bg-(--card-color)", "focus-within:border-red-500/50 focus-within:ring-2 focus-within:ring-red-500/5 border-red-100 dark:border-red-900/30 font-semibold")} onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}>
                {values.hangup_config.trigger_keywords.map((kw: string, i: number) => (
                  <Badge key={i} variant="outline" className="bg-red-50 break-all dark:bg-red-900/20 border-red-100 dark:border-red-800/50 text-red-600 px-3 py-1.5 rounded-lg gap-1.5 text-xs">
                    {kw}
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeKeyword("hangup_config.trigger_keywords", i);
                      }}
                      className="hover:bg-red-200 dark:hover:bg-red-800 rounded-md p-0.5 bg-[unset]! text-red-500 p-0! h-[unset]!"
                    >
                      <Plus size={12} className="rotate-45" />
                    </Button>
                  </Badge>
                ))}
                <Input
                  placeholder={values.hangup_config.trigger_keywords.length === 0 ? t("press_enter_to_add_eg_goodbye", "Press Enter to add (e.g. goodbye)") : t("add_another", "Add another...")}
                  className="flex-1 min-w-37.5 bg-transparent outline-none text-sm placeholder:text-slate-400 border-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                      e.preventDefault();
                      const val = e.currentTarget.value.trim();
                      if (val && !values.hangup_config.trigger_keywords.includes(val)) {
                        addKeyword("hangup_config.trigger_keywords", val);
                        e.currentTarget.value = "";
                      }
                    }
                  }}
                />
              </div>
            </div>
            <div className="space-y-3">
              <Label className="text-sm font-semibold">{t("last_greeting", "Last Greeting")}</Label>
              <Input placeholder={t("thanks_for_reaching_out_goodbye", "Thanks for reaching out. Goodbye!")} {...getFieldProps("hangup_config.farewell_message")} className="rounded-lg h-11" />
              <p className="text-[12px] text-slate-500">{t("final_words_spoken_desc", "The final words spoken before disconnection.")}</p>
            </div>
          </div>
        ) : (
          <div className="p-10 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg text-center">
            <p className="text-sm text-slate-400 font-medium italic">{t("hangup_automation_disabled_desc", "Hangup automation is disabled. The agent will stay on the line until the user disconnects.")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StepConnectivity;
