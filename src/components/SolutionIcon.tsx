import {
  Anchor,
  Blocks,
  Brain,
  Cpu,
  Database,
  Factory,
  Lock,
  Network,
  ShieldAlert,
} from "lucide-react";
import type { SolutionIconName } from "@/data/types";

interface SolutionIconProps {
  name: SolutionIconName;
  className?: string;
}

export function SolutionIcon({ name, className = "h-5 w-5" }: SolutionIconProps) {
  switch (name) {
    case "anchor":
      return <Anchor className={className} aria-hidden="true" />;
    case "shield-alert":
      return <ShieldAlert className={className} aria-hidden="true" />;
    case "factory":
      return <Factory className={className} aria-hidden="true" />;
    case "lock":
      return <Lock className={className} aria-hidden="true" />;
    case "blocks":
      return <Blocks className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "brain":
      return <Brain className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
  }
}
