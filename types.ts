import { LucideIcon } from 'lucide-react';

export interface Feature {
  id: string;
  title: string;
  stakeholder: string;
  description: string;
  icon: LucideIcon;
}

export interface MarketStat {
  label: string;
  value: string;
  description: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface Phase {
  title: string;
  timeline: string;
  sector: string;
  description: string;
}

export interface Comparison {
  feature: string;
  ourSolution: string;
  competition: string;
}