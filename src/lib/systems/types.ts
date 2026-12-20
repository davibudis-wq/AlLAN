export type DieSize = 4 | 6 | 8 | 10 | 12 | 16 | 20;

export interface AttributeDef {
  key: string;
  label: string;
  type: "die" | "numeric";
  defaultDieSize?: DieSize;
  defaultNumeric?: number;
}

export interface SkillDef {
  key: string;
  label: string;
  attributeKey: string;
}

export type RollKind = "op2e" | "d20";

export interface RPGSystem {
  id: string;
  name: string;
  description: string;
  version: string;
  rollKind: RollKind;
  attributes: AttributeDef[];
  skills: SkillDef[];
}

export interface CharacterData {
  attributes: Record<string, number>;
  skills: Record<string, number>;
}

export interface Character {
  id: string;
  systemId: string;
  name: string;
  data: CharacterData;
  createdAt: string;
}
