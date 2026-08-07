"use client";

import React from "react";
import { useToastStore, ToastItem } from "@/store/toastStore";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";

export default function ToastProvider() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  );
}

function ToastCard({ toast, onClose }: { toast: ToastItem; onClose: () => void }) {
  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />;
      case "info":
      default:
        return <Info className="w-4 h-4 text-sky-400 shrink-0" />;
    }
  };

  const getBorderColor = () => {
    switch (toast.type) {
      case "success":
        return "border-emerald-500/40 bg-zinc-900/95";
      case "error":
        return "border-red-500/40 bg-zinc-900/95";
      case "warning":
        return "border-amber-500/40 bg-zinc-900/95";
      case "info":
      default:
        return "border-sky-500/40 bg-zinc-900/95";
    }
  };

  return (
    <div
      className={`pointer-events-auto flex items-center justify-between p-3 rounded-xl border ${getBorderColor()} shadow-2xl backdrop-blur-md transition-all animate-in fade-in slide-in-from-bottom-2 duration-200`}
    >
      <div className="flex items-center gap-2.5 text-xs text-zinc-200 font-medium pr-2">
        {getIcon()}
        <span>{toast.message}</span>
      </div>
      <button
        onClick={onClose}
        className="text-zinc-500 hover:text-zinc-300 p-1 rounded-md transition-colors cursor-pointer"
        aria-label="Close notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
