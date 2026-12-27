import {
  Zap,
  WashingMachine,
  Truck,
  ShieldCheck,
  Timer,
  Clock,
  Sun,
  Calendar,
  Shirt,
  Sparkles,
  Footprints,
  BedDouble,
  Smile,
} from 'lucide-react';
import type { IconName } from '../data/content';

interface IconProps {
  name: IconName;
  className?: string;
}

const iconMap = {
  zap: Zap,
  'washing-machine': WashingMachine,
  truck: Truck,
  'shield-check': ShieldCheck,
  timer: Timer,
  clock: Clock,
  sun: Sun,
  calendar: Calendar,
  shirt: Shirt,
  sparkles: Sparkles,
  footprints: Footprints,
  'bed-double': BedDouble,
  smile: Smile,
};

export function Icon({ name, className = 'w-5 h-5' }: IconProps) {
  const Component = iconMap[name] ?? Sparkles;
  return <Component className={className} aria-hidden="true" strokeWidth={2} />;
}
