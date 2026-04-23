import { 
  BookOpen, 
  Trophy, 
  BarChart3, 
  User, 
  Menu, 
  Flame, 
  Heart, 
  ChevronRight, 
  Edit3, 
  Zap, 
  CheckCircle2, 
  Lock, 
  ArrowUpRight,
  LayoutDashboard,
  Settings,
  Layers,
  CalendarDays,
  Target,
  BrainCircuit,
  Gavel
} from 'lucide-react';

export type Page = 'landing' | 'dashboard' | 'path' | 'question' | 'login' | 'signup' | 'path-selection' | 'onboarding' | 'today' | 'error-log' | 'progress' | 'analysis';

export type TrackId = 'gmat';

export interface NavItem {
  id: Page;
  label: string;
  icon: any;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Daily', icon: LayoutDashboard },
  { id: 'error-log', label: 'Errors', icon: Gavel },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
];
