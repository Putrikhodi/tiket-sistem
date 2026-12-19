'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TicketBooking } from '@/types/ticket';

interface TicketState {
  bookings: TicketBooking[];
  addBooking: (booking: TicketBooking) => void;
  clearBookings: () => void;
}

export const useTicketStore = create<TicketState>()(
  persist(
    (set) => ({
      bookings: [],
      addBooking: (booking) =>
        set((state) => ({ bookings: [booking, ...state.bookings] })),
      clearBookings: () => set({ bookings: [] }),
    }),
    { name: 'simple-ticketing-bookings' }
  )
);