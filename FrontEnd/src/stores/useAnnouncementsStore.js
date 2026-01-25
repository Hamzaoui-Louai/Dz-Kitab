import {create} from "zustand";

export const useAnnouncementsStore = create((set) => ({

    search: "",
    index: 0,
    filters: {
        publishDateMin: null,
        publishDateMax: null,
        priceMin: null,
        priceMax: null,
        language: null,
        state: null,
    },

setSearch: (value) => set({ search: value }),

setIndex: (value) => set({ index: value }),

setFilters: (filters) => set({ filters }),

updateFilter: (key, value) =>
    set((state) => ({
        filters: { ...state.filters, [key]: value },
    })),

resetFilters: () =>
    set({
        filters: {
            publishDateMin: null,
            publishDateMax: null,
            priceMin: null,
            priceMax: null,
            language: null,
            state: null,
        },
    }),
}));
