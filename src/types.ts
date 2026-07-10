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

