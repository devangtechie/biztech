import React from "react";
import { prisma } from "@/lib/prisma";
import { History, Shield, Lock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminAuditLogsPage() {
  const logs = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">System Security &amp; Audit Trail</h1>
          <p className="text-xs text-slate-400">
            Immutable log of all administrative actions, data requests, and logins
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1220] text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Timestamp (IST)</th>
                <th className="p-4">Action</th>
                <th className="p-4">Actor &amp; Role</th>
                <th className="p-4">Target Entity</th>
                <th className="p-4">IP Address</th>
                <th className="p-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-400">
                    <History className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="font-bold text-white text-sm">No Audit Logs Recorded Yet</p>
                    <p className="text-[11px] text-slate-500 max-w-sm mx-auto mt-1">
                      Administrative security events, staff actions, and login events will be logged here in real time.
                    </p>
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-mono text-[11px] text-slate-400">
                      {new Date(log.createdAt).toLocaleString("en-IN")}
                    </td>
                    <td className="p-4 font-bold text-primary font-mono text-[11px]">
                      {log.action}
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-white">{log.userName || "System"}</span>
                      <span className="text-[10px] text-slate-400 block font-mono">({log.role})</span>
                    </td>
                    <td className="p-4 font-medium text-slate-300">
                      {log.entity} {log.entityId ? `#${log.entityId.slice(0, 8)}` : ""}
                    </td>
                    <td className="p-4 font-mono text-[11px] text-slate-400">
                      {log.ipAddress || "127.0.0.1"}
                    </td>
                    <td className="p-4 text-slate-300 max-w-xs truncate">
                      {log.details || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
