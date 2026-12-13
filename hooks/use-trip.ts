import { useSyncExternalStore } from 'react';

/** The traveller's current trip, shared by Home, Route planning, Navigation and Buddy. */
export type Trip = { from: string; to: string; rerouted: boolean };

let state: Trip = { from: 'KL Sentral', to: 'Ampang Park', rerouted: false };
const listeners = new Set<() => void>();

export const tripStore = {
  get: () => state,
  set(patch: Partial<Trip>) {
    state = { ...state, ...patch };
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function useTrip() {
  return useSyncExternalStore(tripStore.subscribe, tripStore.get, tripStore.get);
}
