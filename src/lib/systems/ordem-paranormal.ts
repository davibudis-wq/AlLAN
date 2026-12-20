import type { RPGSystem } from "./types";

const ATTRS = [
  { key: "agi", label: "Agilidade" },
  { key: "for", label: "Força" },
  { key: "int", label: "Intelecto" },
  { key: "pre", label: "Presença" },
  { key: "vig", label: "Vigor" },
] as const;

const SKILLS: [string, string, string][] = [
  ["acrobacia", "Acrobacia", "agi"],
  ["adestramento", "Adestramento", "pre"],
  ["atletismo", "Atletismo", "for"],
  ["artes", "Artes", "pre"],
  ["atualidades", "Atualidades", "int"],
  ["ciencias", "Ciências", "int"],
  ["crime", "Crime", "agi"],
  ["diplomacia", "Diplomacia", "pre"],
  ["enganacao", "Enganação", "pre"],
  ["fortitude", "Fortitude", "vig"],
  ["furtividade", "Furtividade", "agi"],
  ["iniciativa", "Iniciativa", "agi"],
  ["intimidacao", "Intimidação", "pre"],
  ["intuicao", "Intuição", "pre"],
  ["investigacao", "Investigação", "int"],
  ["luta", "Luta", "for"],
  ["medicina", "Medicina", "int"],
  ["ocultismo", "Ocultismo", "int"],
  ["percepcao", "Percepção", "pre"],
  ["pilotagem", "Pilotagem", "agi"],
  ["pontaria", "Pontaria", "agi"],
  ["prestidigitacao", "Prestidigitação", "agi"],
  ["profissao", "Profissão", "int"],
  ["reflexos", "Reflexos", "agi"],
  ["religiao", "Religião", "pre"],
  ["sobrevivencia", "Sobrevivência", "int"],
  ["tatica", "Tática", "int"],
  ["tecnologia", "Tecnologia", "int"],
  ["vontade", "Vontade", "pre"],
];

export const ordemParanormalSystem: RPGSystem = {
  id: "ordem-paranormal",
  name: "Ordem Paranormal (2E)",
  description: "Sistema de dados em escada com atributos e perícias em d4–d20.",
  version: "0.1",
  rollKind: "op2e",
  attributes: ATTRS.map((a) => ({
    key: a.key,
    label: a.label,
    type: "die" as const,
    defaultDieSize: 4 as const,
  })),
  skills: SKILLS.map(([key, label, attributeKey]) => ({
    key,
    label,
    attributeKey,
  })),
};
