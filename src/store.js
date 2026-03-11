import { create } from 'zustand';

const useStore = create((set) => ({
  user: null, // { name: string, email: string }
  bookings: [], // { id: string, caretakerId: number, date: string, service: string, caretakerName: string }
  
  login: (userData) => set({ user: userData }),
  logout: () => set({ user: null, bookings: [] }),
  
  addBooking: (booking) => set((state) => ({
    bookings: [...state.bookings, { ...booking, id: Date.now().toString() }]
  })),
}));

export default useStore;
