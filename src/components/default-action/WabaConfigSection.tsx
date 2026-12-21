/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { CONFIG_FIELDS } from "@/src/data/defaultAction";
import { Button } from "@/src/elements/ui/button";
import { Skeleton } from "@/src/elements/ui/skeleton";
import { cn } from "@/src/lib/utils";
import {
  useGetWabaConfigurationQuery,
  useUpdateWabaConfigurationMutation,
} from "@/src/redux/api/wabaConfigurationApi";
import {
  WabaConfigSectionProps
} from "@/src/types/defaultAction";
import {
  DelayedAiTakeoverConfig,
  DelayedReplyRef,
  ReplyRef,
  WabaConfigPayload,
} from "@/src/types/wabaConfiguration";
import { Input } from "@/src/elements/ui/input";
import { Label } from "@/src/elements/ui/label";
import { Textarea } from "@/src/elements/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/elements/ui/select";
import { Bot, Clock, Info, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import ConfigRow from "./waba-config/ConfigRow";
import ToggleSwitch from "./waba-config/ToggleSwitch";

const isConfigFieldEnabled = (val: any) => {
  return !!(val && typeof val === "object" && val.id);
};

const getInitialExpandedMap = (config: WabaConfigPayload) => {
  const map: Record<string, boolean> = {};
  CONFIG_FIELDS.forEach((field) => {
    map[field.key] = isConfigFieldEnabled(
      config[field.key as keyof WabaConfigPayload],
    );
  });
  return map;
};

const WabaConfigSection: React.FC<WabaConfigSectionProps> = ({ wabaId }) => {
  const [localConfig, setLocalConfig] = useState<WabaConfigPayload>({});
  const [initialConfig, setInitialConfig] = useState<WabaConfigPayload>({});
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const initializedWabaId = useRef<string | null>(null);

  const hasChanges =
    JSON.stringify(localConfig) !== JSON.stringify(initialConfig);

  const { data, isLoading, isError } = useGetWabaConfigurationQuery(wabaId, {
    skip: !wabaId,
  });
  const [updateConfig, { isLoading: isSaving }] =
    useUpdateWabaConfigurationMutation();

  useEffect(() => {
    if (data?.data && initializedWabaId.current !== wabaId) {
      const d = data.data;
      const config = {
        out_of_working_hours: d.out_of_working_hours ?? null,
        welcome_message: d.welcome_message ?? null,
        delayed_reply: d.delayed_reply ?? null,
        fallback_message: d.fallback_message ?? null,
        reengagement_message: d.reengagement_message ?? null,
        round_robin_assignment: d.round_robin_assignment ?? false,
        delayed_ai_takeover: d.delayed_ai_takeover ?? {
          enabled: false,
          delay_minutes: 3,
          chatbot_id: null,
          fallback_message: "একটু অপেক্ষা করুন, আমাদের সম্মানিত কাস্টমার কেয়ার প্রতিনিধি এসে আপনার সাথে যোগাযোগ করছেন।",
          trigger_mode: "always",
          skip_if_assigned: false,
        },
      };

      setLocalConfig(config);
      setInitialConfig(config);

      setExpandedMap(getInitialExpandedMap(config));
      initializedWabaId.current = wabaId;
    }
  }, [data, wabaId]);

  const saveConfig = useCallback(
    async (newConfig: WabaConfigPayload) => {
      try {
        const response = await updateConfig({
          wabaId,
          data: newConfig,
        }).unwrap();
        toast.success(response.message || "Configuration saved");
      } catch (err: any) {
        toast.error(err?.data?.message || "Failed to save configuration");
      }
    },
    [wabaId, updateConfig],
  );

  const handleToggleExpand = (key: string) => {
    setExpandedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReplyChange = (
    key: keyof WabaConfigPayload,
    ref: ReplyRef | null,
  ) => {
    setLocalConfig((prev) => ({ ...prev, [key]: ref }));
  };

  const handleDelayChange = (minutes: number) => {
    const current = localConfig.delayed_reply as DelayedReplyRef | null;
    const newRef: DelayedReplyRef | null = current
      ? { ...current, delay_minutes: minutes }
      : { id: "", type: "", delay_minutes: minutes };
    setLocalConfig((prev) => ({ ...prev, delayed_reply: newRef }));
  };

  const handleRoundRobin = (v: boolean) => {
    setLocalConfig((prev) => ({ ...prev, round_robin_assignment: v }));
  };

  const delayedAi: DelayedAiTakeoverConfig = localConfig.delayed_ai_takeover ?? {
    enabled: false,
    delay_minutes: 3,
    chatbot_id: null,
    fallback_message: "একটু অপেক্ষা করুন, আমাদের সম্মানিত কাস্টমার কেয়ার প্রতিনিধি এসে আপনার সাথে যোগাযোগ করছেন।",
    trigger_mode: "always",
    skip_if_assigned: false,
  };

  const updateDelayedAi = (patch: Partial<DelayedAiTakeoverConfig>) => {
    setLocalConfig((prev) => ({
      ...prev,
      delayed_ai_takeover: { ...delayedAi, ...patch },
    }));
  };

  const handleSave = () => {
    saveConfig(localConfig);
    setInitialConfig(localConfig);
  };

  const handleDiscard = () => {
    setLocalConfig(initialConfig);
    setExpandedMap(getInitialExpandedMap(initialConfig));
    toast.info("Changes discarded");
  };

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="p-4 bg-white dark:bg-(--card-color) rounded-xl border border-slate-200/60 dark:border-(--card-border-color) space-y-3"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="w-32 h-5" />
                <Skeleton className="w-5 h-5 rounded-md" />
              </div>
              <Skeleton className="w-full h-24 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-2 py-14 text-slate-400">
        <Info size={28} />
        <p className="text-sm">Could not load configuration. Please refresh.</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {CONFIG_FIELDS.filter((_, i) => i % 2 === 0).map((field) => (
              <ConfigRow
                key={field.key}
                field={field}
                value={localConfig[field.key] as any}
                enabled={isConfigFieldEnabled(localConfig[field.key])}
                isExpanded={!!expandedMap[field.key]}
                isSaving={isSaving}
                wabaId={wabaId}
                onReplyChange={(ref) => handleReplyChange(field.key, ref)}
                onDelayChange={
                  field.hasDelayMinutes ? handleDelayChange : undefined
                }
                onToggleExpand={() => handleToggleExpand(field.key)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {CONFIG_FIELDS.filter((_, i) => i % 2 !== 0).map((field) => (
              <ConfigRow
                key={field.key}
                field={field}
                value={localConfig[field.key] as any}
                enabled={isConfigFieldEnabled(localConfig[field.key])}
                isExpanded={!!expandedMap[field.key]}
                isSaving={isSaving}
                wabaId={wabaId}
                onReplyChange={(ref) => handleReplyChange(field.key, ref)}
                onDelayChange={
                  field.hasDelayMinutes ? handleDelayChange : undefined
                }
                onToggleExpand={() => handleToggleExpand(field.key)}
              />
            ))}
            <div className="rounded-lg border border-slate-100 dark:border-(--card-border-color)/50 bg-white dark:bg-(--card-color) shadow-sm">
              <div className="flex items-center justify-between p-4 sm:p-5">
                <div className="flex items-start gap-3 flex-1 min-w-0 pr-4">
                  <div className="mt-0.5 p-2 rounded-lg bg-slate-100 dark:bg-(--dark-body) text-slate-400">
                    <Loader2
                      size={15}
                      className={cn(
                        localConfig.round_robin_assignment &&
                          "text-primary animate-pulse",
                      )}
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={cn(
                        "text-sm font-bold",
                        localConfig.round_robin_assignment
                          ? "text-slate-800 dark:text-white"
                          : "text-slate-500 dark:text-slate-400",
                      )}
                    >
                      Sequential assignment
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 leading-relaxed">
                      Automatically assign incoming chats to agents in rotation
                    </p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={!!localConfig.round_robin_assignment}
                  onChange={handleRoundRobin}
                  disabled={isSaving}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Delayed AI Takeover (Per WhatsApp Number / Workspace) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="rounded-xl border border-slate-200/80 dark:border-(--card-border-color) bg-white dark:bg-(--card-color) shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 sm:p-5">
            <div className="flex items-start gap-3 flex-1 min-w-0 pr-4">
              <div className={cn("mt-0.5 p-2 rounded-lg transition-colors", delayedAi.enabled ? "bg-primary/10 text-primary" : "bg-slate-100 dark:bg-(--dark-body) text-slate-400")}>
                <Bot size={16} />
              </div>
              <div className="min-w-0">
                <p className={cn("text-sm font-bold", delayedAi.enabled ? "text-slate-800 dark:text-white" : "text-slate-500 dark:text-slate-400")}>
                  Delayed AI Auto-Reply (Human Fallback)
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 leading-relaxed">
                  Automatically activate AI to answer unanswered customer messages after a custom delay (e.g. 2, 4, or 5 minutes) for this WhatsApp number.
                </p>
              </div>
            </div>
            <ToggleSwitch
              checked={delayedAi.enabled}
              onChange={(v) => updateDelayedAi({ enabled: v })}
              disabled={isSaving}
            />
          </div>

          <AnimatePresence initial={false}>
            {delayedAi.enabled && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="overflow-hidden border-t border-slate-100 dark:border-(--card-border-color)"
              >
                <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-50/50 dark:bg-(--page-body-bg)/50">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <Clock size={13} className="text-primary" />
                      Wait Time Before AI Activates (Minutes)
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min={1}
                        max={1440}
                        value={delayedAi.delay_minutes}
                        onChange={(e) => updateDelayedAi({ delay_minutes: Math.max(1, Number(e.target.value) || 1) })}
                        className="h-10 w-24 rounded-lg bg-white dark:bg-(--card-color)"
                      />
                      {[2, 3, 5, 10].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => updateDelayedAi({ delay_minutes: m })}
                          className={cn(
                            "px-3 h-10 rounded-lg text-xs font-semibold border transition-all cursor-pointer",
                            delayedAi.delay_minutes === m
                              ? "bg-primary text-white border-primary"
                              : "bg-white dark:bg-(--card-color) text-slate-600 dark:text-slate-300 border-slate-200 dark:border-(--card-border-color) hover:border-primary/40"
                          )}
                        >
                          {m}m
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Trigger Schedule
                    </Label>
                    <Select
                      value={delayedAi.trigger_mode}
                      onValueChange={(v) => updateDelayedAi({ trigger_mode: v as DelayedAiTakeoverConfig["trigger_mode"] })}
                    >
                      <SelectTrigger className="h-10 rounded-lg bg-white dark:bg-(--card-color)">
                        <SelectValue placeholder="Select schedule" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="always">Always (24/7)</SelectItem>
                        <SelectItem value="business_hours">Only During Working Hours</SelectItem>
                        <SelectItem value="after_hours">Only Outside Working Hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Fallback Message (When AI Is Unsure or Fails)
                    </Label>
                    <Textarea
                      rows={2}
                      value={delayedAi.fallback_message}
                      onChange={(e) => updateDelayedAi({ fallback_message: e.target.value })}
                      placeholder="একটু অপেক্ষা করুন, আমাদের সম্মানিত কাস্টমার কেয়ার প্রতিনিধি এসে আপনার সাথে যোগাযোগ করছেন।"
                      className="rounded-lg bg-white dark:bg-(--card-color) text-sm"
                    />
                  </div>

                  <div className="flex items-center justify-between md:col-span-2 p-3 rounded-lg bg-white dark:bg-(--card-color) border border-slate-200/70 dark:border-(--card-border-color)">
                    <div>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Skip if assigned to a human agent
                      </p>
                      <p className="text-[11px] text-slate-400">
                        If enabled, AI will not intervene on chats already assigned to a team member.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={delayedAi.skip_if_assigned}
                      onChange={(v) => updateDelayedAi({ skip_if_assigned: v })}
                      disabled={isSaving}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Save Changes Floating Bar */}
      {hasChanges && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white dark:bg-(--card-color) p-4 rounded-lg border border-slate-200 dark:border-(--card-border-color) shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="flex flex-col pr-4 border-r border-slate-100 dark:border-slate-800">
            <span className="text-sm font-bold text-slate-800 dark:text-white">
              Unsaved Changes
            </span>
            <span className="text-xs text-slate-400">
              You have unsaved configuration updates
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDiscard}
              disabled={isSaving}
              className="text-slate-500 hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium px-4 h-10 rounded-lg"
            >
              Discard
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-primary hover:bg-primary/90 text-white font-bold px-6 h-10 rounded-lg shadow-lg shadow-primary/20 flex items-center gap-2 transition-all active:scale-95"
            >
              {isSaving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Configuration"
              )}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default WabaConfigSection;
