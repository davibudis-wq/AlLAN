"use client";
import { useState } from "react";
import { parseNotation, type RollResult } from "@/lib/dice/engine";

export default function DicePage() {
  const [input, setInput] = useState("1d20");
  const [result, setResult] = useState<RollResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function roll() {
    try {
      setResult(parseNotation(input));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Rolador de dados</h1>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ex: 2d6+3, 1d20-2"
          className="flex-1 px-3 py-2 bg-neutral-900 border border-neutral-800 rounded"
        />
        <button
          onClick={roll}
          className="px-5 py-2 bg-blue-600 rounded hover:bg-blue-700"
        >
          Rolar
        </button>
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {result && (
        <div className="border border-neutral-700 rounded p-4">
          <div className="text-sm text-neutral-400">
            <code>{result.formula}</code> →{" "}
            <strong className="text-white">{result.total}</strong>
          </div>
          <div className="text-xs text-neutral-500 mt-2">
            {result.dice.map((d, i) => (
              <span key={i} className="mr-2">
                d{d.sides}={d.value}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 flex-wrap">
        {["1d20", "2d6", "3d6", "1d100", "4d6+2"].map((f) => (
          <button
            key={f}
            onClick={() => setInput(f)}
            className="text-xs px-3 py-1 border border-neutral-700 rounded hover:bg-neutral-800"
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
