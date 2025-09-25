import { create } from 'zustand';
import type{ User } from '../types';

interface UserStore {
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  
  setUsers: (users: User[]) => void;
  setCurrentUser: (user: User) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: number, user: Partial<User>) => void;
  deleteUser: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  users: [],
  currentUser: null,
  loading: false,
  error: null,

  setUsers: (users) => set({ users }),

  setCurrentUser: (user) => set({ currentUser: user }),

  addUser: (user) => {
    const newUser: User = {
      ...user,
      id: Math.max(0, ...get().users.map(u => u.id)) + 1,
    };
    set((state) => ({ users: [...state.users, newUser] }));
  },

  updateUser: (id, updatedUser) => {
    set((state) => ({
      users: state.users.map((user) =>
        user.id === id ? { ...user, ...updatedUser } : user
      ),
    }));
  },

  deleteUser: (id) => {
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    }));
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),
}));