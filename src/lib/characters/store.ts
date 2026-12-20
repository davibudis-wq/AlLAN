"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Character, CharacterData } from "@/lib/systems/types";

interface Store {
  characters: Character[];
  addCharacter: (input: {
    systemId: string;
    name: string;
    data: CharacterData;
  }) => Character;
  removeCharacter: (id: string) => void;
  bySystem: (systemId: string) => Character[];
}

export const useCharacterStore = create<Store>()(
  persist(
    (set, get) => ({
      characters: [],
      addCharacter: (input) => {
        const c: Character = {
          ...input,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ characters: [...s.characters, c] }));
        return c;
      },
      removeCharacter: (id) =>
        set((s) => ({ characters: s.characters.filter((c) => c.id !== id) })),
      bySystem: (systemId) =>
        get().characters.filter((c) => c.systemId === systemId),
    }),
    { name: "allan.characters" }
  )
);
