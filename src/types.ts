export type UserRole = 'admin' | 'agent';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

export type AuthScreen = 'signin' | 'signup' | 'forgot';

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
  currentScreen: AuthScreen;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
}

export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assignedTo: string;
  dueDate: string;
  category: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  status: 'success' | 'warning' | 'info';
  details: string;
}

export interface DashboardStats {
  totalRevenue: number;
  activeUsers: number;
  conversionRate: number;
  openTasks: number;
  revenueChange: number;
  usersChange: number;
  conversionChange: number;
  tasksChange: number;
}