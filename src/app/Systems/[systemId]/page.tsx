"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { systemRegistry } from "@/lib/systems/registry";
import { useCharacterStore } from "@/lib/characters/store";
import { rollOp2e, rollD20, type RollResult } from "@/lib/dice/engine";

export default function SystemPage({
  params,
}: {
  params: { systemId: string };
}) {
  const system = systemRegistry.get(params.systemId);
  const characters = useCharacterStore((s) =>
    s.characters.filter((c) => c.systemId === params.systemId)
  );
  const removeCharacter = useCharacterStore((s) => s.removeCharacter);
  const [lastRoll, setLastRoll] = useState<RollResult | null>(null);

  if (!system) return notFound();

  function handleRoll(characterId: string, skillKey: string) {
    if (!system) return;
    const c = characters.find((x) => x.id === characterId);
    if (!c) return;
    const skill = system.skills.find((s) => s.key === skillKey);
    if (!skill) return;

    const attrValue = c.data.attributes[skill.attributeKey] ?? 0;
    const skillValue = c.data.skills[skillKey] ?? 0;

    let result: RollResult;
    if (system.rollKind === "op2e") {
      result = rollOp2e(attrValue, skillValue);
    } else {
      const mod = Math.floor((attrValue - 10) / 2) + skillValue;
      result = rollD20(mod);
    }
    setLastRoll(result);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{system.name}</h1>
        <p className="text-neutral-400 text-sm mt-1">{system.description}</p>
      </div>

      <div className="flex gap-3">
        <Link
          href={`/systems/${system.id}/characters/new`}
          className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 text-sm"
        >
          + Novo personagem
        </Link>
      </div>

      {lastRoll && (
        <div
          className={`border rounded p-4 ${
            lastRoll.isCritical
              ? "border-yellow-500"
              : lastRoll.isFumble
              ? "border-red-600"
              : "border-neutral-700"
          }`}
        >
          <div className="text-sm text-neutral-400">
            Rolagem: <code>{lastRoll.formula}</code>
          </div>
          <div className="text-2xl font-bold mt-1">
            {lastRoll.total}
            {lastRoll.isCritical && (
              <span className="ml-2 text-yellow-500 text-sm">CRÍTICO!</span>
            )}
            {lastRoll.isFumble && (
              <span className="ml-2 text-red-500 text-sm">FALHA CRÍTICA!</span>
            )}
          </div>
          <div className="text-xs text-neutral-500 mt-1">
            Dados:{" "}
            {lastRoll.dice.map((d) => `d${d.sides}=${d.value}`).join(", ")}
            {system.rollKind === "op2e" &&
              ` · RA=${lastRoll.highest} · RB=${lastRoll.lowest}`}
          </div>
        </div>
      )}

      <section>
        <h2 className="text-lg font-semibold mb-3">
          Personagens ({characters.length})
        </h2>
        {characters.length === 0 ? (
          <p className="text-neutral-500 text-sm">Nenhum personagem ainda.</p>
        ) : (
          <div className="space-y-4">
            {characters.map((c) => (
              <div key={c.id} className="border border-neutral-800 rounded p-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold">{c.name}</h3>
                  <button
                    onClick={() => removeCharacter(c.id)}
                    className="text-xs text-neutral-500 hover:text-red-500"
                  >
                    remover
                  </button>
                </div>
                <div className="text-xs text-neutral-500 mt-2 flex gap-3 flex-wrap">
                  {system.attributes.map((a) => (
                    <span key={a.key}>
                      {a.label}:{" "}
                      {a.type === "die"
                        ? `d${c.data.attributes[a.key]}`
                        : c.data.attributes[a.key]}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {system.skills.map((sk) => (
                    <button
                      key={sk.key}
                      onClick={() => handleRoll(c.id, sk.key)}
                      className="text-xs px-2 py-1 border border-neutral-700 rounded hover:bg-neutral-800"
                    >
                      {sk.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
