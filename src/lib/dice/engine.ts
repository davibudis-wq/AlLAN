export interface DieRoll {
  sides: number;
  value: number;
}

export interface RollResult {
  dice: DieRoll[];
  total: number;
  highest: number;
  lowest: number;
  isCritical: boolean;
  isFumble: boolean;
  formula: string;
  timestamp: string;
}

const rollDie = (sides: number) => Math.floor(Math.random() * sides) + 1;

export function rollOp2e(attrDie: number, skillDie: number, mod = 0): RollResult {
  const dice: DieRoll[] = [{ sides: attrDie, value: rollDie(attrDie) }];
  if (skillDie > 0) dice.push({ sides: skillDie, value: rollDie(skillDie) });

  const values = dice.map((d) => d.value);
  const total = values.reduce((a, b) => a + b, 0) + mod;
  const highest = Math.max(...values);
  const lowest = Math.min(...values);

  const counts: Record<number, number> = {};
  for (const v of values) if (v >= 6) counts[v] = (counts[v] ?? 0) + 1;
  const isCritical = Object.values(counts).some((c) => c >= 2);
  const isFumble = values.every((v) => v === 1);

  const parts = [`d${attrDie}`];
  if (skillDie > 0) parts.push(`d${skillDie}`);
  if (mod) parts.push(mod > 0 ? `+${mod}` : `${mod}`);

  return {
    dice,
    total,
    highest,
    lowest,
    isCritical,
    isFumble,
    formula: parts.join(" "),
    timestamp: new Date().toISOString(),
  };
}

export function rollD20(modifier = 0): RollResult {
  const die = rollDie(20);
  return {
    dice: [{ sides: 20, value: die }],
    total: die + modifier,
    highest: die,
    lowest: die,
    isCritical: die === 20,
    isFumble: die === 1,
    formula: `d20 ${modifier >= 0 ? "+" : ""}${modifier}`,
    timestamp: new Date().toISOString(),
  };
}

export function parseNotation(input: string): RollResult {
  const clean = input.replace(/\s/g, "").toLowerCase();
  const terms = clean.match(/[+-]?\d*d\d+|[+-]?\d+/g);
  if (!terms) throw new Error("Notação inválida");

  const dice: DieRoll[] = [];
  let flatMod = 0;

  for (const t of terms) {
    if (t.includes("d")) {
      const m = t.match(/([+-]?)(\d*)d(\d+)/)!;
      const sign = m[1] === "-" ? -1 : 1;
      const count = m[2] ? parseInt(m[2]) : 1;
      const sides = parseInt(m[3]);
      for (let i = 0; i < count; i++) {
        dice.push({ sides, value: rollDie(sides) * sign });
      }
    } else {
      flatMod += parseInt(t);
    }
  }

  const values = dice.map((d) => d.value);
  return {
    dice,
    total: values.reduce((a, b) => a + b, 0) + flatMod,
    highest: Math.max(...values),
    lowest: Math.min(...values),
    isCritical: false,
    isFumble: false,
    formula: input,
    timestamp: new Date().toISOString(),
  };
}
