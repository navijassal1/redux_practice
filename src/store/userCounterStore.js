"use client"; // IMPORTANT: ensures store is client-side only

import { create } from "zustand";

const userCounterStore = create((set) => ({
  count: 0,
  increament: () => set(state => ({ count: state.count + 1 })),
  decreament: () => set(state => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

export default userCounterStore;
