import { create } from "zustand";
import type { Appointment, Doctor } from "@/lib/types";

type State = {
  selectedDate: string;
  nowLabel: string;
  doctors: Doctor[];
  appointments: Appointment[];
  search: string;
  isLoading: boolean;
  setSearch: (v: string) => void;
  setSelectedDate: (iso: string) => void;
  setNowLabel: (v: string) => void;
  setData: (doctors: Doctor[], appointments: Appointment[]) => void;
  setLoading: (v: boolean) => void;
};

export const useCalendarStore = create<State>((set) => ({
  selectedDate: new Date().toISOString().slice(0, 10),
  nowLabel: "",
  doctors: [],
  appointments: [],
  search: "",
  isLoading: true,
  setSearch: (v) => set({ search: v }),
  setSelectedDate: (iso) => set({ selectedDate: iso }),
  setNowLabel: (v) => set({ nowLabel: v }),
  setData: (doctors, appointments) => set({ doctors, appointments }),
  setLoading: (v) => set({ isLoading: v })
}));
