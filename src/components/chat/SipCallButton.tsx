/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/src/elements/ui/button";
import { Input } from "@/src/elements/ui/input";
import {
  useGetActiveSipExtensionQuery,
  useHangupSipCallMutation,
  useStartWebSipCallMutation,
  useUploadSipRecordingMutation,
} from "@/src/redux/api/sipApi";
import { useAppSelector } from "@/src/redux/hooks";
import { getInitials } from "@/src/utils";
import Link from "next/link";
import { Room, RoomEvent, Track } from "livekit-client";
import {
  AlertCircle,
  Delete,
  Grid3x3,
  Loader2,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Radio,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

interface SipCallButtonProps {
  phoneNumber: string;
  contactName?: string;
  contactId?: string | null;
}

type CallStatus = "idle" | "connecting" | "ringing" | "connected" | "ended" | "error";

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

const SipCallButton = ({ phoneNumber, contactName, contactId }: SipCallButtonProps) => {
  const prefersReducedMotion = useReducedMotion();
  const selectedWorkspace = useAppSelector((state: any) => state.workspace?.selectedWorkspace);
  const workspaceId: string | undefined = selectedWorkspace?._id || selectedWorkspace?.id || undefined;

  const { data: extRes } = useGetActiveSipExtensionQuery(workspaceId, { skip: !phoneNumber });
  const [startWebSipCall] = useStartWebSipCallMutation();
  const [hangupSipCall] = useHangupSipCallMutation();
  const [uploadSipRecording] = useUploadSipRecordingMutation();

  const [isMounted, setIsMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dialValue, setDialValue] = useState(phoneNumber || "");
  const [showKeypad, setShowKeypad] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [callStatus, setCallStatus] = useState<CallStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [activeCall, setActiveCall] = useState<{
    room_name: string;
    from_extension: string;
    to_number: string;
  } | null>(null);

  const roomRef = useRef<Room | null>(null);
  const audioElsRef = useRef<HTMLMediaElement[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mixerDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const localMicStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const activeRoomNameRef = useRef<string | null>(null);
  const elapsedRef = useRef<number>(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setDialValue(phoneNumber || "");
  }, [phoneNumber]);

  useEffect(() => {
    elapsedRef.current = elapsedSec;
  }, [elapsedSec]);

  useEffect(() => {
    if (callStatus !== "ringing" && callStatus !== "connected") {
      return;
    }
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [callStatus]);

  const stopAndUploadRecording = useCallback(
    async (roomName: string | null) => {
      const recorder = mediaRecorderRef.current;
      mediaRecorderRef.current = null;

      if (recorder && recorder.state !== "inactive") {
        await new Promise<void>((resolve) => {
          recorder.onstop = () => resolve();
          try {
            recorder.stop();
          } catch {
            resolve();
          }
        });
      }

      setIsRecording(false);

      if (localMicStreamRef.current) {
        localMicStreamRef.current.getTracks().forEach((t) => t.stop());
        localMicStreamRef.current = null;
      }
      if (audioCtxRef.current) {
        try {
          await audioCtxRef.current.close();
        } catch {}
        audioCtxRef.current = null;
      }
      mixerDestRef.current = null;

      const chunks = recordedChunksRef.current;
      recordedChunksRef.current = [];

      if (roomName && chunks.length > 0) {
        const mimeType = chunks[0]?.type || "audio/webm";
        const blob = new Blob(chunks, { type: mimeType });
        if (blob.size > 1024) {
          const ext = mimeType.includes("ogg") ? "ogg" : mimeType.includes("mp4") ? "m4a" : "webm";
          const formData = new FormData();
          formData.append("room_name", roomName);
          formData.append("recording", blob, `sip_${roomName}.${ext}`);
          try {
            await uploadSipRecording(formData).unwrap();
          } catch {
            // Do not block hangup UI if recording upload fails
          }
        }
      }
    },
    [uploadSipRecording]
  );

  const startLocalRecording = useCallback(async () => {
    try {
      if (typeof window === "undefined" || typeof MediaRecorder === "undefined") return;
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const dest = ctx.createMediaStreamDestination();
      audioCtxRef.current = ctx;
      mixerDestRef.current = dest;
      recordedChunksRef.current = [];

      if (navigator.mediaDevices?.getUserMedia) {
        try {
          const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          localMicStreamRef.current = micStream;
          const micSource = ctx.createMediaStreamSource(micStream);
          micSource.connect(dest);
        } catch {
          // Proceed even if mic permission denied; remote track may still record
        }
      }

      const preferredMime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "";

      const recorder = preferredMime
        ? new MediaRecorder(dest.stream, { mimeType: preferredMime })
        : new MediaRecorder(dest.stream);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.start(1000);
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch {
      setIsRecording(false);
    }
  }, []);

  const attachRemoteTrackToMixer = useCallback((mediaStreamTrack: MediaStreamTrack) => {
    try {
      const ctx = audioCtxRef.current;
      const dest = mixerDestRef.current;
      if (ctx && dest && ctx.state !== "closed") {
        const remoteStream = new MediaStream([mediaStreamTrack]);
        const source = ctx.createMediaStreamSource(remoteStream);
        source.connect(dest);
      }
    } catch {}
  }, []);

  const cleanupLiveKit = useCallback(async () => {
    try {
      await roomRef.current?.disconnect();
    } catch {}
    roomRef.current = null;
    audioElsRef.current.forEach((el) => el.remove());
    audioElsRef.current = [];
    setIsMuted(false);
  }, []);

  useEffect(() => {
    return () => {
      try {
        roomRef.current?.disconnect();
      } catch {}
      audioElsRef.current.forEach((el) => el.remove());
      audioElsRef.current = [];
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        try {
          mediaRecorderRef.current.stop();
        } catch {}
      }
      if (localMicStreamRef.current) {
        localMicStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const sipInfo = extRes?.data;
  const isSipReady = Boolean(sipInfo?.enabled);
  const defaultExt = sipInfo?.extension || "100";

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleToggleMute = async () => {
    const next = !isMuted;
    setIsMuted(next);
    if (localMicStreamRef.current) {
      localMicStreamRef.current.getAudioTracks().forEach((t) => {
        t.enabled = !next;
      });
    }
    if (roomRef.current) {
      try {
        await roomRef.current.localParticipant.setMicrophoneEnabled(!next);
      } catch {}
    }
  };

  const handleToggleSpeaker = () => {
    const next = !isSpeakerOn;
    setIsSpeakerOn(next);
    audioElsRef.current.forEach((el) => {
      el.muted = !next;
      el.volume = next ? 1 : 0;
    });
  };

  const handleKeypadPress = (key: string) => {
    if (callStatus === "connecting" || callStatus === "ringing" || callStatus === "connected") {
      toast.info(`DTMF: ${key}`);
      return;
    }
    setDialValue((prev) => `${prev}${key}`);
  };

  const startCall = async (targetNumber: string) => {
    const clean = targetNumber.trim();
    if (!clean) {
      toast.error("Please enter a phone number or extension");
      return;
    }

    setErrorMessage(null);
    setElapsedSec(0);
    setCallStatus("connecting");
    setIsModalOpen(true);
    setShowKeypad(false);

    // Start local recording right away so every call attempt has voice capture ready
    await startLocalRecording();

    try {
      const res = await startWebSipCall({
        to_number: clean,
        contact_name: contactName,
        contact_id: contactId || null,
        workspace_id: workspaceId || null,
      }).unwrap();

      const roomName = res.data.room_name;
      activeRoomNameRef.current = roomName;
      setActiveCall({
        room_name: roomName,
        from_extension: res.data.from_extension,
        to_number: res.data.to_number,
      });
      setCallStatus("ringing");

      // Connect browser WebRTC audio via LiveKit
      if (res.data.token && res.data.livekit_url) {
        try {
          const room = new Room({ adaptiveStream: true, dynacast: true });
          room.on(RoomEvent.TrackSubscribed, (track) => {
            if (track.kind === Track.Kind.Audio) {
              const el = track.attach();
              el.muted = !isSpeakerOn;
              el.volume = isSpeakerOn ? 1 : 0;
              document.body.appendChild(el);
              audioElsRef.current.push(el);
              if (track.mediaStreamTrack) {
                attachRemoteTrackToMixer(track.mediaStreamTrack);
              }
              setCallStatus("connected");
            }
          });
          room.on(RoomEvent.Disconnected, () => {
            const endedRoom = activeRoomNameRef.current;
            activeRoomNameRef.current = null;
            setActiveCall(null);
            setCallStatus("ended");
            void stopAndUploadRecording(endedRoom);
          });
          roomRef.current = room;
          await room.connect(res.data.livekit_url, res.data.token);
          await room.localParticipant.setMicrophoneEnabled(!isMuted);
        } catch {
          // Keep SIP trunk call active even if browser WSS endpoint is blocked
        }
      }

      toast.success(`Calling ${res.data.to_number} from Ext ${res.data.from_extension}...`);
    } catch (err: any) {
      const msg = err?.data?.message || "Could not start SIP call. Check your SIP settings in Step 5.";
      setErrorMessage(msg);
      setCallStatus("error");
      await stopAndUploadRecording(activeRoomNameRef.current);
      activeRoomNameRef.current = null;
      toast.error(msg);
    }
  };

  const handleHangup = async () => {
    const roomName = activeCall?.room_name || activeRoomNameRef.current;
    const durationSec = elapsedRef.current;
    activeRoomNameRef.current = null;
    setActiveCall(null);
    setCallStatus("ended");

    await cleanupLiveKit();
    await stopAndUploadRecording(roomName || null);

    if (roomName) {
      try {
        await hangupSipCall({ room_name: roomName, duration_sec: durationSec }).unwrap();
      } catch {}
    }
    toast.info("Call ended • Log & recording saved");
  };

  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (callStatus === "connecting" || callStatus === "ringing" || callStatus === "connected") {
      setIsModalOpen(true);
      return;
    }
    // Requirement: Clicking SIP immediately starts the call and opens the modal
    void startCall(dialValue || phoneNumber);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (callStatus === "ended" || callStatus === "error") {
      setCallStatus("idle");
      setErrorMessage(null);
      setShowKeypad(false);
    }
  };

  const isInActiveCall = callStatus === "connecting" || callStatus === "ringing" || callStatus === "connected";
  const displayTarget = contactName || activeCall?.to_number || dialValue || phoneNumber;
  const displayNumber = activeCall?.to_number || dialValue || phoneNumber;
  const displayExt = activeCall?.from_extension || defaultExt;

  const statusText =
    callStatus === "connecting"
      ? "Connecting to SIP trunk..."
      : callStatus === "ringing"
      ? "Ringing..."
      : callStatus === "connected"
      ? "Connected"
      : callStatus === "ended"
      ? "Call Ended"
      : callStatus === "error"
      ? "Call Failed"
      : "Ready to dial";

  const modalContent = (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-(--landing-card-dark)/60 backdrop-blur-[2px] p-4"
          onClick={handleCloseModal}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-(--card-color) border border-slate-200 dark:border-(--card-border-color) shadow-2xl overflow-hidden text-slate-800 dark:text-white"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-(--page-body-bg) border-b border-slate-200 dark:border-(--card-border-color)">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-primary/10 text-primary">
                  <Radio size={12} className={isInActiveCall ? "animate-pulse" : ""} />
                  Ext {displayExt}
                </span>
                {isRecording && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/10 text-red-600 dark:text-red-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    REC
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title={isInActiveCall ? "Minimize call window" : "Close"}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {/* Contact Avatar & Call Status */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="relative flex items-center justify-center">
                  {isInActiveCall && !prefersReducedMotion && (
                    <>
                      <motion.span
                        animate={{ scale: [1, 1.45], opacity: [0.45, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                        className="absolute w-20 h-20 rounded-full bg-primary/25"
                      />
                      <motion.span
                        animate={{ scale: [1, 1.25], opacity: [0.55, 0] }}
                        transition={{ duration: 1.6, delay: 0.4, repeat: Infinity, ease: "easeOut" }}
                        className="absolute w-20 h-20 rounded-full bg-primary/20"
                      />
                    </>
                  )}
                  <div
                    className={`relative w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold shadow-sm border-2 ${
                      callStatus === "error"
                        ? "bg-red-50 dark:bg-red-500/10 text-red-600 border-red-200 dark:border-red-500/30"
                        : callStatus === "connected"
                        ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 border-emerald-200 dark:border-emerald-500/30"
                        : "bg-primary/10 text-primary border-primary/20"
                    }`}
                  >
                    {callStatus === "error" ? (
                      <AlertCircle size={30} />
                    ) : (
                      getInitials(displayTarget || "C")
                    )}
                  </div>
                </div>

                <div className="space-y-1 max-w-full">
                  <h3 className="text-lg font-bold tracking-tight truncate px-2">
                    {displayTarget}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {displayNumber}
                  </p>
                  <div className="pt-1 flex items-center justify-center gap-2">
                    {callStatus === "connecting" && (
                      <Loader2 size={13} className="animate-spin text-primary" />
                    )}
                    <span
                      className={`text-xs font-semibold ${
                        callStatus === "error"
                          ? "text-red-600 dark:text-red-400"
                          : callStatus === "connected" || callStatus === "ringing"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {statusText}
                    </span>
                    {(callStatus === "ringing" || callStatus === "connected" || callStatus === "ended") && (
                      <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-(--page-body-bg) text-slate-700 dark:text-slate-300">
                        {formatTimer(elapsedSec)}
                      </span>
                    )}
                  </div>
                </div>

                {errorMessage && (
                  <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl px-3 py-2 w-full">
                    {errorMessage}
                  </p>
                )}
              </div>

              {/* Optional Editable Number Input when Dialpad is Open & Not in Call */}
              <AnimatePresence initial={false}>
                {showKeypad && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="space-y-3 overflow-hidden"
                  >
                    {!isInActiveCall && (
                      <div className="flex items-center gap-2">
                        <Input
                          value={dialValue}
                          onChange={(e) => setDialValue(e.target.value)}
                          placeholder="Phone number or Ext (101)"
                          className="h-9 bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color) font-mono text-sm"
                        />
                        {dialValue && (
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => setDialValue((v) => v.slice(0, -1))}
                            className="h-9 w-9 shrink-0 border-slate-200 dark:border-(--card-border-color)"
                          >
                            <Delete size={15} />
                          </Button>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-2">
                      {KEYPAD.map((key) => (
                        <motion.button
                          key={key}
                          type="button"
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                          onClick={() => handleKeypadPress(key)}
                          className="h-10 rounded-xl bg-slate-50 dark:bg-(--page-body-bg) hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-(--card-border-color) text-sm font-semibold transition-colors cursor-pointer"
                        >
                          {key}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Call Controls: Mute / Loud / Keypad */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={handleToggleMute}
                  className={`flex flex-col items-center justify-center gap-1.5 py-3 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    isMuted
                      ? "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-700 dark:text-amber-400"
                      : "bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color) text-slate-700 dark:text-slate-200 hover:border-primary/40"
                  }`}
                >
                  {isMuted ? <MicOff size={18} /> : <Mic size={18} />}
                  <span>{isMuted ? "Muted" : "Mute"}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={handleToggleSpeaker}
                  className={`flex flex-col items-center justify-center gap-1.5 py-3 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    isSpeakerOn
                      ? "bg-primary/10 border-primary/30 text-primary"
                      : "bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color) text-slate-700 dark:text-slate-200 hover:border-primary/40"
                  }`}
                >
                  {isSpeakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  <span>{isSpeakerOn ? "Loud" : "Quiet"}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  onClick={() => setShowKeypad((k) => !k)}
                  className={`flex flex-col items-center justify-center gap-1.5 py-3 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    showKeypad
                      ? "bg-primary/10 border-primary/30 text-primary"
                      : "bg-slate-50 dark:bg-(--page-body-bg) border-slate-200 dark:border-(--card-border-color) text-slate-700 dark:text-slate-200 hover:border-primary/40"
                  }`}
                >
                  <Grid3x3 size={18} />
                  <span>Keypad</span>
                </motion.button>
              </div>

              {/* Primary Action: End Call OR Call Again */}
              <div className="flex items-center justify-center pt-1">
                {isInActiveCall ? (
                  <motion.button
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    onClick={handleHangup}
                    className="w-full h-12 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <PhoneOff size={18} />
                    End Call
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    onClick={() => startCall(dialValue || phoneNumber)}
                    disabled={!dialValue.trim() && !phoneNumber.trim()}
                    className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <PhoneCall size={18} />
                    Call Again
                  </motion.button>
                )}
              </div>

              <div className="flex flex-col items-center gap-1 pt-1">
                <p className="text-[11px] text-center text-slate-400 dark:text-slate-500">
                  All SIP calls are automatically logged &amp; recorded.
                </p>
                <Link
                  href="/ai_call_assistant/logs"
                  onClick={() => setIsModalOpen(false)}
                  className="text-[11px] font-semibold text-primary hover:underline"
                >
                  Open Call Logs &amp; Recordings →
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={handleTriggerClick}
        title={isSipReady ? `Call via SIP (Ext ${defaultExt})` : "Call via SIP (configure in Call Agent → Step 5)"}
        className={`flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold transition-all shrink-0 cursor-pointer ${
          isInActiveCall
            ? "bg-emerald-600 text-white shadow-sm animate-pulse"
            : "bg-primary/10 text-primary hover:bg-primary hover:text-white"
        }`}
      >
        <PhoneCall size={12} />
        <span className="hidden sm:inline">
          {isInActiveCall ? formatTimer(elapsedSec) : `SIP${isSipReady ? ` (${defaultExt})` : ""}`}
        </span>
      </button>

      {/* Minimized floating pill if user minimized an active call */}
      <AnimatePresence>
        {isInActiveCall && !isModalOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={() => setIsModalOpen(true)}
            className="fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white dark:bg-(--card-color) border border-emerald-300 dark:border-emerald-500/40 shadow-xl text-slate-800 dark:text-white cursor-pointer"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold truncate max-w-[140px]">{displayTarget}</span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              {formatTimer(elapsedSec)}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {isMounted && createPortal(modalContent, document.body)}
    </>
  );
};

export default SipCallButton;
