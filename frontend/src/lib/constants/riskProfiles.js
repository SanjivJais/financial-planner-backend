import { BarChart3, Shield, Zap } from "lucide-react";

// Risk Profile Configuration
export const riskProfiles = [
  {
    id: 'conservative',
    title: 'Conservative',
    icon: Shield,
    description: 'You prefer steady, low-risk investments with predictable returns. Capital preservation is your priority over high growth.',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700'
  },
  {
    id: 'moderate',
    title: 'Moderate',
    icon: BarChart3,
    description: 'You seek a balanced approach with moderate risk for reasonable returns. You can handle some market fluctuations.',
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700'
  },
  {
    id: 'aggressive',
    title: 'Aggressive',
    icon: Zap,
    description: 'You are comfortable with high-risk investments for potentially higher returns. You can handle significant market volatility.',
    color: 'from-red-500 to-pink-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700'
  }
];