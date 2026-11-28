import { PenTool, Camera, Scissors, Rocket, Sparkles, Mic, Clapperboard } from "lucide-react";
import type { ServiceIcon as IconName } from "@/data/site";

const map = { PenTool, Camera, Scissors, Rocket, Sparkles, Mic, Clapperboard };

export default function ServiceIcon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} />;
}
