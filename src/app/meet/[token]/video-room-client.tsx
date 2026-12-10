"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mic,
  MicOff,
  Video as VideoIcon,
  VideoOff,
  Camera,
  Share2,
  PhoneOff,
  MessageSquare,
  ShieldCheck,
  Signal,
  Sparkles,
  Star,
  Check,
  ExternalLink,
} from "lucide-react";

export function VideoRoomClient({ meeting }: { meeting: any }) {
  const [joined, setJoined] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<"user" | "environment">("user");
  const [lowBandwidth, setLowBandwidth] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [callEnded, setCallEnded] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Messages in call
  const [messages, setMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    {
      sender: "Neoatom Technician",
      text: "Hello! Welcome to your private demo call. Let me know which parts of the laptop you'd like to inspect first.",
      time: "Just now",
    },
  ]);
  const [inputMsg, setInputMsg] = useState("");

  const laptop = meeting.laptop;

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        sender: meeting.customerName || "You",
        text: inputMsg.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInputMsg("");
  };

  const submitFeedback = async () => {
    try {
      await fetch(`/api/video-meetings/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meetingToken: meeting.meetingToken,
          rating: feedbackRating,
        }),
      });
      setFeedbackSent(true);
    } catch {
      setFeedbackSent(true);
    }
  };

  // 1. Post-Call Screen
  if (callEnded) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-primary/20 text-primary mx-auto flex items-center justify-center mb-4">
            <Check className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black text-white">Call Ended</h2>
          <p className="text-xs text-slate-400 mt-1">
            Thank you for inspecting the {laptop?.title || "Refurbished Laptop"} with us!
          </p>

          {!feedbackSent ? (
            <div className="mt-6 pt-6 border-t border-slate-800 text-xs">
              <p className="font-bold text-white mb-2">How was your live demo experience?</p>
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setFeedbackRating(s)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        s <= feedbackRating ? "fill-amber-400 text-amber-400" : "text-slate-600"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                onClick={submitFeedback}
                className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold transition-colors"
              >
                Submit Feedback
              </button>
            </div>
          ) : (
            <p className="text-xs text-emerald-400 font-bold mt-4">
              Thank you for your rating!
            </p>
          )}

          {laptop && (
            <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col gap-2">
              <Link
                href={`/laptops/${laptop.slug}`}
                className="py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-slate-950 font-black text-xs transition-colors"
              >
                Buy {laptop.modelName} Now (₹{(laptop.sellingPricePaise / 100).toLocaleString("en-IN")})
              </Link>
              <Link href="/" className="text-xs text-slate-400 hover:text-white py-1">
                Return to Storefront
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 2. Pre-Join Test Screen
  if (!joined) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                Private Live Inspection
              </span>
              <h2 className="text-lg sm:text-xl font-black text-white mt-0.5">
                Pre-Join Camera & Mic Test
              </h2>
            </div>
            <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-mono">
              Room: {meeting.meetingToken.slice(0, 8)}...
            </span>
          </div>

          {/* Video Preview Simulation Box */}
          <div className="mt-6 aspect-video bg-slate-950 rounded-2xl overflow-hidden relative flex items-center justify-center border border-slate-800">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 text-primary mx-auto flex items-center justify-center mb-2 animate-pulse">
                <VideoIcon className="w-8 h-8" />
              </div>
              <p className="text-xs font-bold text-white">Camera & Microphone Active</p>
              <p className="text-[11px] text-slate-400 mt-1">Ready to connect to Nehru Place Lab</p>
            </div>

            {/* Controls overlay in preview */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMicMuted(!micMuted)}
                className={`p-3 rounded-full ${micMuted ? "bg-red-500 text-white" : "bg-slate-800 text-white"} hover:scale-105 transition-transform`}
              >
                {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setVideoOff(!videoOff)}
                className={`p-3 rounded-full ${videoOff ? "bg-red-500 text-white" : "bg-slate-800 text-white"} hover:scale-105 transition-transform`}
              >
                {videoOff ? <VideoOff className="w-4 h-4" /> : <VideoIcon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Laptop Summary being demoed */}
          {laptop && (
            <div className="mt-6 p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
              <div>
                <p className="text-slate-400">Scheduled Inspection Device:</p>
                <p className="font-bold text-white mt-0.5">{laptop.title}</p>
                <p className="text-primary font-bold">₹{(laptop.sellingPricePaise / 100).toLocaleString("en-IN")}</p>
              </div>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-bold">
                100% Tested
              </span>
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-400">
              🔒 End-to-end WebRTC encrypted. Video is not recorded.
            </p>

            <button
              onClick={() => setJoined(true)}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-black text-xs shadow-lg transition-transform hover:scale-105"
            >
              Enter Live Demo Room
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. In-Call Connected Screen
  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Top Bar */}
      <div className="h-14 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <h3 className="font-bold text-xs sm:text-sm text-white">
              Live Demo: {laptop?.modelName || "Refurbished Laptop"}
            </h3>
            <span className="text-[10px] text-slate-400">Host: Neoatom Technical Staff (Nehru Place Lab)</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLowBandwidth(!lowBandwidth)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
              lowBandwidth
                ? "bg-amber-500/20 text-amber-400 border-amber-500"
                : "border-slate-700 text-slate-300 hover:border-slate-500"
            }`}
          >
            {lowBandwidth ? "Low-Bandwidth Mode Active" : "HD Mode"}
          </button>

          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">In-Call Chat</span>
          </button>
        </div>
      </div>

      {/* Main Video View Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Video Grid */}
        <div className="flex-1 p-4 grid grid-cols-1 lg:grid-cols-4 gap-4 relative">
          {/* Main Technician Feed (Shows Laptop Body / Hinges / Ports) */}
          <div className="lg:col-span-3 rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden relative flex flex-col justify-between p-4">
            {/* Simulation stream view */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/20 text-primary mx-auto flex items-center justify-center mb-3">
                  <Camera className="w-10 h-10" />
                </div>
                <h4 className="font-bold text-base text-white">
                  Technician Camera Stream ({cameraFacing === "environment" ? "Macro Rear Lens" : "Front Lens"})
                </h4>
                <p className="text-xs text-slate-400 max-w-sm mt-1">
                  Demonstrating live device hardware: casing, display viewing angles, and battery health.
                </p>
              </div>
            </div>

            {/* Pinned Product Card in Call Screen (Section 10.2) */}
            {laptop && (
              <div className="relative z-10 self-start p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-700 max-w-xs shadow-lg text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-black text-white">{laptop.modelName}</span>
                  <span className="font-bold text-primary">₹{(laptop.sellingPricePaise / 100).toLocaleString("en-IN")}</span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1 line-clamp-1">
                  {laptop.processor} • {laptop.ramGb}GB RAM • {laptop.storageGb}GB SSD
                </p>
                <div className="mt-2 flex gap-2">
                  <Link
                    href={`/cart`}
                    onClick={() => {
                      // Add item to cart
                      const item: any = {
                        id: laptop.id,
                        title: laptop.title,
                        slug: laptop.slug,
                        brandName: laptop.brandName,
                        modelName: laptop.modelName,
                        mrpPaise: laptop.mrpPaise,
                        sellingPricePaise: laptop.sellingPricePaise,
                        grade: laptop.grade,
                        warrantyMonths: laptop.warrantyMonths,
                        imageUrl: laptop.images?.[0]?.url || "",
                        processor: laptop.processor,
                        ramGb: laptop.ramGb,
                        storageGb: laptop.storageGb,
                      };
                      localStorage.setItem("neoatom_cart", JSON.stringify([item]));
                    }}
                    className="py-1 px-3 rounded-lg bg-accent text-slate-950 font-black text-[11px]"
                  >
                    Buy This Laptop Now
                  </Link>
                </div>
              </div>
            )}

            {/* Stream badge */}
            <div className="relative z-10 self-end bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm flex items-center gap-1.5">
              <Signal className="w-3 h-3" />
              <span>Live 1080p 60fps</span>
            </div>
          </div>

          {/* Right/Top Self-View Thumbnail */}
          <div className="hidden lg:flex flex-col gap-4">
            <div className="h-48 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden relative flex items-center justify-center p-4">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 mx-auto flex items-center justify-center mb-1">
                  {videoOff ? <VideoOff className="w-5 h-5" /> : <VideoIcon className="w-5 h-5 text-primary" />}
                </div>
                <p className="text-xs font-bold text-white">{meeting.customerName || "You (Customer)"}</p>
                <p className="text-[10px] text-slate-400">{videoOff ? "Video Off" : "Video Active"}</p>
              </div>
            </div>

            {/* Diagnostic Checklist Card */}
            <div className="flex-1 rounded-2xl bg-slate-900/80 border border-slate-800 p-4 text-xs space-y-2">
              <span className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">
                Live Checks Checklist
              </span>
              <div className="space-y-1.5 text-slate-300 text-[11px]">
                <p className="flex items-center gap-1.5 text-emerald-400">
                  <Check className="w-3 h-3" /> Screen Backlight Uniformity
                </p>
                <p className="flex items-center gap-1.5 text-emerald-400">
                  <Check className="w-3 h-3" /> Keyboard Key Actuation
                </p>
                <p className="flex items-center gap-1.5 text-emerald-400">
                  <Check className="w-3 h-3" /> USB/HDMI Physical Ports
                </p>
                <p className="flex items-center gap-1.5 text-emerald-400">
                  <Check className="w-3 h-3" /> Battery Wear Level (~{laptop?.batteryHealthPercent || 90}%)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* In-Call Chat Drawer */}
        {chatOpen && (
          <div className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col justify-between p-4">
            <div>
              <h4 className="font-bold text-sm text-white mb-3">Live Call Chat</h4>
              <div className="space-y-3 max-h-[60vh] overflow-y-auto text-xs pr-1">
                {messages.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                      <span className="font-bold text-primary">{m.sender}</span>
                      <span>{m.time}</span>
                    </div>
                    <p className="text-slate-200">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={sendMessage} className="mt-3 flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-primary text-white font-bold text-xs"
              >
                Send
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Bottom In-Call Controls Bar */}
      <div className="h-18 bg-slate-900 border-t border-slate-800 px-6 py-3 flex items-center justify-center gap-4">
        {/* Mic Toggle */}
        <button
          onClick={() => setMicMuted(!micMuted)}
          aria-label={micMuted ? "Unmute Mic" : "Mute Mic"}
          className={`p-3 rounded-full ${
            micMuted ? "bg-red-500 hover:bg-red-600" : "bg-slate-800 hover:bg-slate-700"
          } text-white transition-all`}
        >
          {micMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        {/* Video Toggle */}
        <button
          onClick={() => setVideoOff(!videoOff)}
          aria-label={videoOff ? "Start Video" : "Stop Video"}
          className={`p-3 rounded-full ${
            videoOff ? "bg-red-500 hover:bg-red-600" : "bg-slate-800 hover:bg-slate-700"
          } text-white transition-all`}
        >
          {videoOff ? <VideoOff className="w-5 h-5" /> : <VideoIcon className="w-5 h-5" />}
        </button>

        {/* Camera Switch (Front / Macro Rear for Ports) */}
        <button
          onClick={() => setCameraFacing(cameraFacing === "user" ? "environment" : "user")}
          aria-label="Switch Camera"
          title="Switch Camera (Front / Macro Rear for Ports)"
          className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-all"
        >
          <Camera className="w-5 h-5" />
        </button>

        {/* Leave / End Call */}
        <button
          onClick={() => setCallEnded(true)}
          aria-label="End Video Call"
          title="End Call"
          className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-transform hover:scale-105"
        >
          <PhoneOff className="w-4 h-4" />
          <span>Leave Demo</span>
        </button>
      </div>
    </div>
  );
}
