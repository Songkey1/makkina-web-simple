import type {
  BrainstormEntry,
  MarketingAsset,
  PricingPlan,
  ProductSpec,
  Project,
} from '@service-god/core';
import { create } from 'zustand';

interface ProjectState {
  currentProject: Project | null;
  brainstormEntries: BrainstormEntry[];
  productSpec: ProductSpec | null;
  marketingAssets: MarketingAsset[];
  pricingPlan: PricingPlan | null;
  setCurrentProject: (project: Project | null) => void;
  setBrainstormEntries: (entries: BrainstormEntry[]) => void;
  setProductSpec: (spec: ProductSpec | null) => void;
  setMarketingAssets: (assets: MarketingAsset[]) => void;
  setPricingPlan: (plan: PricingPlan | null) => void;
  reset: () => void;
}

const initialState = {
  currentProject: null,
  brainstormEntries: [],
  productSpec: null,
  marketingAssets: [],
  pricingPlan: null,
};

export const useProjectStore = create<ProjectState>((set) => ({
  ...initialState,
  setCurrentProject: (project) => set({ currentProject: project }),
  setBrainstormEntries: (entries) => set({ brainstormEntries: entries }),
  setProductSpec: (spec) => set({ productSpec: spec }),
  setMarketingAssets: (assets) => set({ marketingAssets: assets }),
  setPricingPlan: (plan) => set({ pricingPlan: plan }),
  reset: () => set(initialState),
}));
