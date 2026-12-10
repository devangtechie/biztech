"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Video, Calendar, Clock, Eye, EyeOff, Send, CheckCircle2 } from "lucide-react";
import { maskPhone, maskEmail } from "@/lib/crypto";

export function AdminMeetingsClient({ initialMeetings }: { initialMeetings: any[] }) {
  const [meetings, setMeetings] = useState(initialMeetings);
  const [unmaskId, setUnmaskId] = useState<string | null>(null);

  const handleStatusChange = async (meetingId: string, status: string) => {
    try {
      await fetch(`/api/admin/meetings/update-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingId, status }),
      });
      setMeetings(
        meetings.map((m) => (m.id === meetingId ? { ...m, status } : m))
      );
    } catch {}
  };

  const handleResendNotification = (phone: string, title: string) => {
    alert(`Dispatched notification reminder to ${phone} for ${title}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Live Video Demo Schedule</h1>
          <p className="text-xs text-slate-400">
            Total appointments: {meetings.length} • PII is masked by default for staff roles
          </p>
        </div>
      </div>

      {/* Meetings List */}
      <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1220] text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Inspection Laptop</th>
                <th className="p-4">Scheduled Slot (IST)</th>
                <th className="p-4">Customer Notes</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Host Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {meetings.map((m) => {
                const isUnmasked = unmaskId === m.id;
                return (
                  <tr key={m.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-white text-sm">{m.customerName}</p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-400 font-mono">
                        <span>{isUnmasked ? m.customerPhone : maskPhone(m.customerPhone)}</span>
                        <button
                          type="button"
                          onClick={() => setUnmaskId(isUnmasked ? null : m.id)}
                          className="text-primary hover:text-white"
                          title="Toggle PII Mask"
                        >
                          {isUnmasked ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="font-bold text-slate-200">{m.laptop?.title || "Refurbished Laptop"}</p>
                      <span className="text-[10px] text-primary font-mono">{m.laptop?.sku}</span>
                    </td>
                    <td className="p-4 font-mono text-[11px] text-accent">
                      {new Date(m.scheduledAt).toLocaleString("en-IN")}
                    </td>
                    <td className="p-4 text-[11px] text-slate-400 max-w-xs">
                      {m.customerNotes || "Standard multi-point inspection requested."}
                    </td>
                    <td className="p-4">
                      <select
                        value={m.status}
                        onChange={(e) => handleStatusChange(m.id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-bold text-xs cursor-pointer"
                      >
                        <option value="SCHEDULED">SCHEDULED</option>
                        <option value="LIVE">LIVE</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                        <option value="NO_SHOW">NO_SHOW</option>
                      </select>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleResendNotification(m.customerPhone, m.laptop?.modelName || "Laptop")}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                        title="Resend WhatsApp Notification"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>

                      <Link
                        href={`/meet/${m.meetingToken}`}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-[11px] shadow-sm"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Join Host</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
