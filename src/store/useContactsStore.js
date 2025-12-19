import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useContactsStore = create(
  persist(
    (set) => ({
      contacts: [],
      addContact: (contact) =>
        set((state) => ({
          contacts: [contact, ...state.contacts],
        })),
      removeContact: (id) =>
        set((state) => ({
          contacts: state.contacts.filter((c) => c.id !== id),
        })),
    }),
    { name: "contacts-storage" }
  )
);
