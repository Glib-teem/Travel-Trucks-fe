// store/useCampersStore.ts

import { create } from 'zustand';
import { Camper, Filters } from '@/types/camper';
import { campersAPI } from '@/services/api';

interface CampersState {
  campers: Camper[];
  total: number;
  currentPage: number;
  filters: Partial<Filters>;
  isLoading: boolean;
  error: string | null;
  fetchCampers: (reset?: boolean) => Promise<void>;
  setFilters: (filters: Partial<Filters>) => void;
  resetFilters: () => void;
  loadMore: () => Promise<void>;
}

export const useCampersStore = create<CampersState>((set, get) => ({
  campers: [],
  total: 0,
  currentPage: 1,
  filters: {},
  isLoading: false,
  error: null,

  fetchCampers: async (reset = false) => {
    set({ isLoading: true, error: null });

    try {
      const { currentPage, filters } = get();
      const page = reset ? 1 : currentPage;

      const response = await campersAPI.getCampers({
        page,
        limit: 4,
        ...filters,
      });

      set((state) => ({
        campers: reset ? response.items : [...state.campers, ...response.items],
        total: response.total,
        currentPage: page,
        isLoading: false,
      }));
    } catch (err) {
      set({
        error: 'Failed to fetch campers. Please try again later.',
        isLoading: false,
      });
    }
  },

  setFilters: (newFilters) => {
    set({
      filters: newFilters,
      currentPage: 1,
    });
  },

  resetFilters: () => {
    set({
      filters: {},
      currentPage: 1,
      campers: [],
      total: 0,
      error: null,
    });
  },

  loadMore: async () => {
    const { currentPage, total, campers, isLoading } = get();

    if (!isLoading && campers.length < total) {
      const nextPage = currentPage + 1;
      set({ currentPage: nextPage });
      await get().fetchCampers(false);
    }
  },
}));
