import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  currentStep: number;
  isLoading: boolean;
  setSidebarOpen: (open: boolean) => void;
  setCurrentStep: (step: number) => void;
  setLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  currentStep: 1,
  isLoading: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
