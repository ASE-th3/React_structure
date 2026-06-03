import { create } from 'zustand'

interface UsersUIState {
  selectedId: string | null
  select: (id: string | null) => void
}

export const useUsersUI = create<UsersUIState>((set) => ({
  selectedId: null,
  select: (id) => set({ selectedId: id }),
}))
