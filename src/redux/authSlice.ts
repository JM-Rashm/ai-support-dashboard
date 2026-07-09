import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User, AuthScreen } from '../types';

// Standard mockup users for the Demo experience
export const DEMO_ADMIN: User = {
  id: 'usr-1',
  fullName: 'Jane Doe',
  email: 'jane@example.com',
  role: 'admin',
};

export const DEMO_AGENT: User = {
  id: 'usr-2',
  fullName: 'John Smith',
  email: 'john@example.com',
  role: 'agent',
};

const initialState: AuthState = {
  isAuthenticated: false,
  currentUser: null,
  currentScreen: 'signin',
  loading: false,
  error: null,
  successMessage: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setScreen: (state, action: PayloadAction<AuthScreen>) => {
      state.currentScreen = action.payload;
      state.error = null;
      state.successMessage = null;
    },
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.currentUser = action.payload;
      state.error = null;
      state.successMessage = `Successfully logged in as ${action.payload.fullName}!`;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    registerStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    registerSuccess: (state, action: PayloadAction<User>) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.currentUser = action.payload;
      state.error = null;
      state.successMessage = 'Account created successfully! Welcome aboard.';
    },
    registerFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    resetPasswordStart: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    resetPasswordSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.successMessage = `A password reset link has been sent to ${action.payload}.`;
      state.error = null;
    },
    resetPasswordFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
      state.error = null;
      state.successMessage = 'You have logged out successfully.';
      state.currentScreen = 'signin';
    },
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    }
  },
});

export const {
  setScreen,
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  logout,
  clearMessages,
} = authSlice.actions;

export default authSlice.reducer;