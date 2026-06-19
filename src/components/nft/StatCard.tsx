import {
  TrendingUp,
  Image as ImageIcon,
  Users,
  Layers,
  type LucideProps,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { MarketplaceStat } from "@/lib/types";

// Map icon name strings to actual Lucide components
const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  TrendingUp,
  Image: ImageIcon,
  Users,
  Layers,
};

interface StatCardProps {
  stat: MarketplaceStat;
  className?: string;
}

export function StatCard({ stat, className }: StatCardProps) {
  const Icon = ICON_MAP[stat.icon] ?? TrendingUp;

  return (
    <div
      className={cn(
        "glass-card flex flex-col gap-3 p-5",
        "border border-white/5 hover:border-blue-500/30 transition-colors",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">{stat.label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
          <Icon className="h-4 w-4 text-blue-400" />
        </span>
      </div>

      <p className="text-2xl font-bold text-white">{stat.value}</p>

      <span
        className={cn(
          "text-xs font-medium",
          stat.changePositive ? "text-emerald-400" : "text-red-400"
        )}
      >
        {stat.changePositive ? "↑" : "↓"} {stat.change}
      </span>
    </div>
  );
}
