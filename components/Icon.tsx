import {
  BadgeCheck,
  Box,
  CalendarCheck,
  Clock,
  CreditCard,
  EyeOff,
  HeartPulse,
  Layers,
  Shield,
  ShieldCheck,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import type { IconName } from '@/data/navigation';

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = 'h-5 w-5' }: IconProps) {
  switch (name) {
    case 'smile':
      return <Smile className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'shield-plus':
      return <ShieldPlus className={className} aria-hidden="true" />;
    case 'box':
      return <Box className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'credit-card':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'eye-off':
      return <EyeOff className={className} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'calendar-check':
      return <CalendarCheck className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'badge-check':
      return <BadgeCheck className={className} aria-hidden="true" />;
  }
}
