/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/src/elements/ui/button";
import { Input } from "@/src/elements/ui/input";
import {
  useGetActiveSipExtensionQuery,
  useHangupSipCallMutation,
  useStartWebSipCallMutation,
} from "@/src/redux/api/sipApi";
import { useAppSelector } from "@/src/redux/hooks";
import { Room, RoomEvent, Track } from "livekit-client";
import {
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
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface SipCallButtonProps {
  phoneNumber: string;
  contactName?: string;
  contactId?: string | null;
}

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

const SipCallButton = ({ phoneNumber, contactName, contactId }: SipCallButtonProps) => {
  const selectedWorkspace = useAppSelector((state: any) => state.workspace?.selectedWorkspace);
  const workspaceId: string | undefined = selectedWorkspace?._id || selectedWorkspace?.id || undefined;

  const { data: extRes } = useGetActiveSipExtensionQuery(workspaceId, { skip: !phoneNumber });
  const [startWebSipCall, { isLoading }] = useStartWebSipCallMutation();
  const [hangupSipCall] = useHangupSipCallMutation();

  const [isOpen, setIsOpen] = useState(false);
  const [dialValue, setDialValue] = useState(phoneNumber || "");
  const [showKeypad, setShowKeypad] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [activeCall, setActiveCall] = useState<{
    room_name: string;
    from_extension: string;
    to_number: string;
  } | null>(null);

  const roomRef = useRef<Room | null>(null);
  const audioElsRef = useRef<HTMLMediaElement[]>([]);

  useEffect(() => {
    setDialValue(phoneNumber || "");
  }, [phoneNumber]);

  useEffect(() => {
    if (!activeCall) {
      setElapsedSec(0);
      return;
    }
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [activeCall]);

  useEffect(() => {
    return () => {
      try { roomRef.current?.disconnect(); } catch {}
      audioElsRef.current.forEach((el) => el.remove());
      audioElsRef.current = [];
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
    if (activeCall) {
      toast.info(`DTMF: ${key}`);
      return;
    }
    setDialValue((prev) => `${prev}${key}`);
  };

  const cleanupLiveKit = async () => {
    try {
      await roomRef.current?.disconnect();
    } catch {}
    roomRef.current = null;
    audioElsRef.current.forEach((el) => el.remove());
    audioElsRef.current = [];
    setIsMuted(false);
  };

  const startCall = async (targetNumber: string) => {
    const clean = targetNumber.trim();
    if (!clean) {
      toast.error("Please enter a phone number or extension");
      return;
    }
    try {
      const res = await startWebSipCall({
        to_number: clean,
        contact_name: contactName,
        contact_id: contactId || null,
        workspace_id: workspaceId || null,
      }).unwrap();

      setActiveCall({
        room_name: res.data.room_name,
        from_extension: res.data.from_extension,
        to_number: res.data.to_number,
      });
      setIsOpen(true);

      // Connect browser WebRTC audio if LiveKit public WSS is reachable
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
            }
          });
          room.on(RoomEvent.Disconnected, () => {
            setActiveCall(null);
          });
          roomRef.current = room;
          await room.connect(res.data.livekit_url, res.data.token);
          await room.localParticipant.setMicrophoneEnabled(true);
        } catch {
          // Graceful fallback: SIP trunk call stays active even if browser WSS port is blocked
        }
      }

      toast.success(`Calling ${res.data.to_number} from Ext ${res.data.from_extension}...`);
    } catch (err: any) {
      toast.error(err?.data?.message || "Could not start SIP call. Check your SIP settings in Step 5.");
    }
  };

  const handleHangup = async () => {
    const roomName = activeCall?.room_name;
    setActiveCall(null);
    await cleanupLiveKit();
    if (roomName) {
      try {
        await hangupSipCall({ room_name: roomName }).unwrap();
      } catch {}
    }
    toast.info("Call ended");
  };

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        title={isSipReady ? `SIP Softphone (Ext ${defaultExt})` : "SIP Softphone (configure in Call Agent → Step 5)"}
        className="flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all shrink-0 cursor-pointer"
      >
        <PhoneCall size={12} />
        <span className="hidden sm:inline">SIP{isSipReady ? ` (${defaultExt})` : ""}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-6 right-6 z-50 w-76 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700/80 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/60">
              <div className="flex items-center gap-2 min-w-0">
                <Radio size={14} className={activeCall ? "text-emerald-400 animate-pulse" : "text-slate-400"} />
                <span className="text-xs font-bold truncate">
                  SIP Dialer • Ext {activeCall?.from_extension || defaultExt}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-md cursor-pointer"
                title="Minimize"
              >
                <X size={14} />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Active Call Info or Dial Input */}
              {activeCall ? (
                <div className="text-center space-y-1 py-1">
                  <p className="text-sm font-bold truncate">{contactName || activeCall.to_number}</p>
                  <p className="text-xs text-slate-400 font-mono">{activeCall.to_number}</p>
                  <p className="text-xs font-mono text-emerald-400 pt-0.5">{formatTimer(elapsedSec)}</p>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <Input
                    value={dialValue}
                    onChange={(e) => setDialValue(e.target.value)}
                    placeholder="Number or Ext (101)"
                    className="h-9 bg-slate-800 border-slate-700 text-white font-mono text-sm placeholder:text-slate-500"
                  />
                  {dialValue && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setDialValue((v) => v.slice(0, -1))}
                      className="h-9 w-9 text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
                    >
                      <Delete size={15} />
                    </Button>
                  )}
                </div>
              )}

              {/* Keypad */}
              <AnimatePresence initial={false}>
                {(showKeypad || !activeCall) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-3 gap-2 overflow-hidden"
                  >
                    {KEYPAD.map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleKeypadPress(key)}
                        className="h-10 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-sm font-semibold transition-all cursor-pointer"
                      >
                        {key}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Controls: Mute / Loud / Keypad / Call or Hangup */}
              <div className="flex items-center justify-around pt-1">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
                    isMuted ? "bg-amber-500/20 text-amber-400" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                  title={isMuted ? "Unmute Mic" : "Mute Mic"}
                >
                  {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
                  <span className="text-[10px]">{isMuted ? "Muted" : "Mute"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleSpeaker}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
                    isSpeakerOn ? "bg-blue-500/20 text-blue-400" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                  title={isSpeakerOn ? "Speaker On (Loud)" : "Speaker Off"}
                >
                  {isSpeakerOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  <span className="text-[10px]">{isSpeakerOn ? "Loud" : "Quiet"}</span>
                </button>

                {activeCall ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowKeypad((k) => !k)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
                        showKeypad ? "bg-primary/20 text-primary" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }`}
                      title="Dialpad"
                    >
                      <Grid3x3 size={16} />
                      <span className="text-[10px]">Pad</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleHangup}
                      className="flex flex-col items-center gap-1 p-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white active:scale-95 transition-all cursor-pointer"
                      title="End Call"
                    >
                      <PhoneOff size={18} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => startCall(dialValue)}
                    disabled={isLoading || !dialValue.trim()}
                    className="flex items-center gap-1.5 px-5 h-10 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold active:scale-95 transition-all cursor-pointer"
                    title="Call"
                  >
                    {isLoading ? <Loader2 size={15} className="animate-spin" /> : <PhoneCall size={15} />}
                    Call
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SipCallButton;
