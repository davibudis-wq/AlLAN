import type { RPGSystem } from "./types";
import { ordemParanormalSystem } from "./ordem-paranormal";
import { genericD20System } from "./generic-d20";

const systems: RPGSystem[] = [ordemParanormalSystem, genericD20System];

export const systemRegistry = {
  all: () => systems,
  get: (id: string) => systems.find((s) => s.id === id),
};
