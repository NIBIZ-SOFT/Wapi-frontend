/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Badge } from "@/src/elements/ui/badge";
import { Input } from "@/src/elements/ui/input";
import { Label } from "@/src/elements/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/elements/ui/select";
import { cn } from "@/src/lib/utils";
import { useFormikContext } from "formik";
import { History, Mic, Sparkles, Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import InfoModal from "../../common/InfoModal";

const PROVIDERS = [
  { value: "google", label: "Google (Gemini Live)", badge: "Recommended" },
  { value: "elevenlabs", label: "ElevenLabs", badge: "External" },
  { value: "openai", label: "OpenAI", badge: "External" },
];

const GEMINI_VOICES = [
  "Kore",
  "Aoede",
  "Puck",
  "Charon",
  "Fenrir",
  "Leda",
  "Orus",
  "Zephyr",
];

const StepVoiceSTT = () => {
  const { t } = useTranslation();
  const { values, touched, errors, getFieldProps, setFieldValue } = useFormikContext<any>();

  const sttProvider = values.voice_config?.stt_provider || "google";
  const ttsProvider = values.voice_config?.tts_provider || "google";
  const isGoogleOnly = sttProvider === "google" && ttsProvider === "google";
  const voiceId = values.voice_config?.voice_id || (ttsProvider === "google" ? "Kore" : "");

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
            <Mic size={22} />
            <span>{t("voice_stt_title", "Voice & STT Configuration")}</span>
          </div>
          <InfoModal dataKey="voice_stt" iconSize={22} className="text-gray-400 hover:text-primary transition-colors" />
        </div>
        <p className="text-sm text-muted-foreground">
          {t("define_assistant_sounds_desc", "Choose your speech-to-text (STT) and text-to-speech (TTS) providers and voice.")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-1.5">
              <Mic size={14} className="text-primary" />
              {t("stt_provider", "Speech-to-Text (STT) Provider")}
            </Label>
            <Select value={sttProvider} onValueChange={(val) => setFieldValue("voice_config.stt_provider", val)}>
              <SelectTrigger className="h-11 rounded-lg bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color)">
                <SelectValue placeholder="Select STT Provider" />
              </SelectTrigger>
              <SelectContent>
                {PROVIDERS.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    <div className="flex items-center gap-2">
                      <span>{p.label}</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-primary/20 text-primary">
                        {p.badge}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-1.5">
              <Volume2 size={14} className="text-primary" />
              {t("tts_provider", "Text-to-Speech (TTS) Provider")}
            </Label>
            <Select value={ttsProvider} onValueChange={(val) => setFieldValue("voice_config.tts_provider", val)}>
              <SelectTrigger className="h-11 rounded-lg bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color)">
                <SelectValue placeholder="Select TTS Provider" />
              </SelectTrigger>
              <SelectContent>
                {PROVIDERS.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    <div className="flex items-center gap-2">
                      <span>{p.label}</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-primary/20 text-primary">
                        {p.badge}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4 sm:p-5 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-100 dark:border-amber-900/50">
            <History size={20} className="text-amber-600 shrink-0" />
            <p className="text-xs text-amber-700 dark:text-amber-200">
              {t("transcription_enabled_desc", "Transcription is enabled by default for all calls to ensure accuracy and history retrieval.")}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">{t("voice_name_id", "Voice Name / ID")}</Label>
            {ttsProvider === "google" ? (
              <Select value={GEMINI_VOICES.includes(voiceId) ? voiceId : "Kore"} onValueChange={(val) => setFieldValue("voice_config.voice_id", val)}>
                <SelectTrigger className="h-11 rounded-lg bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color)">
                  <SelectValue placeholder="Select Gemini Voice" />
                </SelectTrigger>
                <SelectContent>
                  {GEMINI_VOICES.map((v) => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                placeholder={t("voice_id_placeholder", "e.g. cGXLo2HkSQrNgdmatXEq")}
                {...getFieldProps("voice_config.voice_id")}
                className="h-11 rounded-lg shadow-inner bg-slate-50/50"
              />
            )}
            <p className="text-[11px] text-slate-500">
              {ttsProvider === "google"
                ? t("gemini_voice_desc", "Select a built-in Gemini 4 Live preset voice.")
                : t("external_voice_desc", "Enter the voice ID for your selected TTS provider.")}
            </p>
          </div>

          {isGoogleOnly ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="flex items-start gap-3 p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg border border-emerald-200/70 dark:border-emerald-900/50"
            >
              <Sparkles size={18} className="text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                  {t("gemini_live_direct_active", "Direct Gemini 4 Live Mode")}
                </p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300 leading-relaxed">
                  {t("no_external_voice_key_needed", "Uses your Gemini AI API Key from Step 2 for both STT and TTS. No ElevenLabs or OpenAI key is required.")}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="space-y-2"
            >
              <Label className="text-sm font-semibold">{t("voice_api_key", "Voice Provider API Key")}</Label>
              <Input
                type="password"
                placeholder="••••••••••••••••"
                {...getFieldProps("voice_config.api_key")}
                className={cn(
                  "h-11 rounded-lg shadow-inner bg-slate-50/50",
                  (touched.voice_config as any)?.api_key && (errors.voice_config as any)?.api_key && "border-red-500"
                )}
              />
              <p className="text-[11px] text-slate-500">
                {t("secure_key_tts_desc", "Your secure API key for the selected STT/TTS provider.")}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StepVoiceSTT;
