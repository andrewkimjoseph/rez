"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      expand={true}
      richColors={false}
      closeButton={true}
      duration={4000}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-slate-900 group-[.toaster]:border-2 group-[.toaster]:border-border group-[.toaster]:shadow-[var(--shadow-brutal-lg)]",
          description: "group-[.toast]:text-slate-600 group-[.toast]:text-sm",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:hover:bg-primary/90 group-[.toast]:rounded-[2px] group-[.toast]:px-3 group-[.toast]:py-1.5 group-[.toast]:text-sm group-[.toast]:font-medium",
          cancelButton:
            "group-[.toast]:bg-slate-100 group-[.toast]:text-slate-700 group-[.toast]:hover:bg-slate-200 group-[.toast]:rounded-[2px] group-[.toast]:px-3 group-[.toast]:py-1.5 group-[.toast]:text-sm group-[.toast]:font-medium",
          success:
            "group-[.toast]:bg-emerald-50 group-[.toast]:text-emerald-900 group-[.toast]:border-2 group-[.toast]:border-foreground",
          error:
            "group-[.toast]:bg-red-50 group-[.toast]:text-red-900 group-[.toast]:border-2 group-[.toast]:border-foreground",
          warning:
            "group-[.toast]:bg-amber-50 group-[.toast]:text-amber-900 group-[.toast]:border-2 group-[.toast]:border-foreground",
          info: "group-[.toast]:bg-blue-50 group-[.toast]:text-blue-900 group-[.toast]:border-2 group-[.toast]:border-foreground",
          default:
            "group-[.toast]:bg-white group-[.toast]:text-slate-900 group-[.toast]:border-2 group-[.toast]:border-foreground",
        },
        style: {
          borderRadius: "2px",
          borderWidth: "2px",
          boxShadow: "var(--shadow-brutal)",
          padding: "1rem",
          minWidth: "320px",
          maxWidth: "420px",
        },
      }}
    />
  );
}

