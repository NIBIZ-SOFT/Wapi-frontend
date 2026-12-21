/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Badge } from "@/src/elements/ui/badge";
import { Input } from "@/src/elements/ui/input";
import { Label } from "@/src/elements/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/elements/ui/select";
import { Switch } from "@/src/elements/ui/switch";
import { Textarea } from "@/src/elements/ui/textarea";
import { cn } from "@/src/lib/utils";
import { useFormikContext } from "formik";
import { Bot, Globe, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import InfoModal from "../../common/InfoModal";

const AI_MODELS = [
  {
    id: "gemini-4-live",
    label: "Gemini 4 Live",
    badge: "Native STT + TTS",
    description: "Real-time bidirectional voice model with lowest latency",
  },
  {
    id: "gemini-4-live-translate",
    label: "Gemini 4 Live Translate",
    badge: "Translation",
    description: "Real-time speech-to-speech translation across 70+ languages",
  },
  {
    id: "gemini-3.8-flash",
    label: "Gemini 3.8 Flash",
    badge: "Fast Multimodal",
    description: "High-speed reasoning & conversational responses",
  },
  {
    id: "gemini-3.5-flash-lite",
    label: "Gemini 3.5 Flash Lite",
    badge: "Lightweight",
    description: "Budget-friendly fast text generation model",
  },
];

const CUSTOM_OPTION = "__custom__";

const StepAIIntelligence = () => {
  const { t } = useTranslation();
  const { values, touched, errors, getFieldProps, setFieldValue } = useFormikContext<any>();

  const currentModelId = values.ai_config?.model_id || "gemini-4-live";
  const isKnownModel = AI_MODELS.some((m) => m.id === currentModelId);
  const [useCustom, setUseCustom] = useState(!isKnownModel);

  const selectedModelMeta = AI_MODELS.find((m) => m.id === currentModelId);

  const handleModelChange = (val: string) => {
    if (val === CUSTOM_OPTION) {
      setUseCustom(true);
    } else {
      setUseCustom(false);
      setFieldValue("ai_config.model_id", val);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="mx-auto space-y-8"
    >
      <div className="space-y-2 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary font-semibold text-lg">
            <Bot size={22} />
            <span>{t("ai_intelligence_title", "AI Intelligence (Gemini)")}</span>
          </div>
          <InfoModal dataKey="ai_intelligence" iconSize={22} className="text-gray-400 hover:text-primary transition-colors" />
        </div>
        <p className="text-sm text-muted-foreground">
          {t("configure_brain_desc", "Configure the brain of your assistant using Google's powerful Gemini models.")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">{t("model_engine", "Model Engine")}</Label>
            {selectedModelMeta && (
              <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20 uppercase tracking-tighter flex items-center gap-1">
                <Sparkles size={10} />
                {selectedModelMeta.badge}
              </Badge>
            )}
          </div>
          <Select value={useCustom ? CUSTOM_OPTION : currentModelId} onValueChange={handleModelChange}>
            <SelectTrigger className="h-12 rounded-lg bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color)">
              <SelectValue placeholder={t("select_ai_model", "Select AI Model")} />
            </SelectTrigger>
            <SelectContent>
              {AI_MODELS.map((model) => (
                <SelectItem key={model.id} value={model.id}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">{model.label}</span>
                    <span className="text-[10px] font-mono text-slate-400">{model.id}</span>
                  </div>
                </SelectItem>
              ))}
              <SelectItem value={CUSTOM_OPTION}>
                <span className="font-medium text-primary">{t("custom_model_id", "Custom Model ID...")}</span>
              </SelectItem>
            </SelectContent>
          </Select>

          {useCustom ? (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="pt-2"
            >
              <Input
                placeholder="e.g. gemini-4-live"
                value={currentModelId}
                onChange={(e) => setFieldValue("ai_config.model_id", e.target.value)}
                className="h-10 rounded-lg font-mono text-sm"
              />
            </motion.div>
          ) : (
            selectedModelMeta && (
              <p className="text-[11px] text-slate-500">{selectedModelMeta.description}</p>
            )
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">{t("ai_api_key", "AI API Key")}</Label>
          <Input
            type="password"
            placeholder="••••••••••••••••"
            {...getFieldProps("ai_config.api_key")}
            className={cn(
              "h-12 rounded-lg",
              (touched.ai_config as any)?.api_key && (errors.ai_config as any)?.api_key && "border-red-500"
            )}
          />
          <p className="text-[11px] text-slate-500">
            {currentModelId.includes("live")
              ? t("gemini_live_key_hint", "Used directly for Gemini 4 Live voice (STT + AI + TTS) — no ElevenLabs key needed.")
              : t("gemini_key_hint", "Your Google Gemini API key.")}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">{t("system_instructions_personality", "System Instructions / Personality")}</Label>
          <Textarea
            placeholder={t("system_instructions_placeholder", "You are a helpful customer service representative for a luxury hotel...")}
            {...getFieldProps("ai_config.prompt")}
            className="min-h-40 rounded-lg p-4 shadow-inner"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
              <Globe size={14} /> {t("knowledge_base_url", "Knowledge Base URL")}
            </Label>
            <Input
              placeholder={t("knowledge_base_url_placeholder", "https://docs.yourcompany.com")}
              {...getFieldProps("ai_config.training_url")}
              className="rounded-lg h-12"
            />
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-(--page-body-bg) rounded-lg border border-slate-100 dark:border-(--card-border-color)">
            <div className="space-y-0.5">
              <span className="text-sm font-semibold">{t("natural_conciseness", "Natural Conciseness")}</span>
              <p className="text-[10px] text-slate-500 leading-tight">{t("optimizes_ai_vocal_naturalness", "Optimizes AI for vocal naturalness.")}</p>
            </div>
            <Switch
              checked={values.ai_config.include_concise_instruction}
              onCheckedChange={(val) => setFieldValue("ai_config.include_concise_instruction", val)}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StepAIIntelligence;
