import { PackageOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title = "Nothing here yet",
  description = "Check back later or try a different filter.",
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-20 px-6 text-center",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-800 text-slate-500">
        {icon ?? <PackageOpen className="h-8 w-8" />}
      </div>
      <div className="max-w-xs">
        <p className="text-base font-semibold text-slate-300">{title}</p>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
