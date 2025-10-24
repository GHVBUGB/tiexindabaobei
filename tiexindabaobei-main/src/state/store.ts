import { create } from 'zustand';

type RootState = {
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
};

export const useRootStore = create<RootState>((set) => ({
  hydrated: false,
  setHydrated: (value) => set({ hydrated: value }),
}));


