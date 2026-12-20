import type { RPGSystem } from "./types";

const ATTRS: [string, string][] = [
  ["str", "Força"],
  ["dex", "Destreza"],
  ["con", "Constituição"],
  ["int", "Inteligência"],
  ["wis", "Sabedoria"],
  ["cha", "Carisma"],
];

const SKILLS: [string, string, string][] = [
  ["atletismo", "Atletismo", "str"],
  ["acrobacia", "Acrobacia", "dex"],
  ["furtividade", "Furtividade", "dex"],
  ["investigacao", "Investigação", "int"],
  ["percepcao", "Percepção", "wis"],
  ["persuasao", "Persuasão", "cha"],
  ["intimidacao", "Intimidação", "cha"],
  ["arcanismo", "Arcanismo", "int"],
];

export const genericD20System: RPGSystem = {
  id: "generic-d20",
  name: "D20 Genérico",
  description: "Base d20 clássica com 6 atributos numéricos (3–18) e modificadores.",
  version: "0.1",
  rollKind: "d20",
  attributes: ATTRS.map(([key, label]) => ({
    key,
    label,
    type: "numeric" as const,
    defaultNumeric: 10,
  })),
  skills: SKILLS.map(([key, label, attributeKey]) => ({
    key,
    label,
    attributeKey,
  })),
};
