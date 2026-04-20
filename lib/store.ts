import { create } from "zustand";
import type { ProjectInput, ProjectPlan } from "./types";

interface PlanStore {
  input: ProjectInput | null;
  plan: ProjectPlan | null;
  loading: boolean;
  error: string | null;
  setInput: (input: ProjectInput) => void;
  setPlan: (plan: ProjectPlan | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const usePlanStore = create<PlanStore>((set) => ({
  input: null,
  plan: null,
  loading: false,
  error: null,
  setInput: (input) => set({ input }),
  setPlan: (plan) => set({ plan }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  reset: () => set({ input: null, plan: null, loading: false, error: null }),
}));
