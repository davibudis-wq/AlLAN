import Link from "next/link";
import { systemRegistry } from "@/lib/systems/registry";

export default function SystemsPage() {
  const systems = systemRegistry.all();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Sistemas disponíveis</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {systems.map((s) => (
          <Link
            key={s.id}
            href={`/systems/${s.id}`}
            className="border border-neutral-800 rounded p-5 hover:border-neutral-600 transition"
          >
            <h2 className="font-semibold text-lg">{s.name}</h2>
            <p className="text-sm text-neutral-400 mt-1">{s.description}</p>
            <p className="text-xs text-neutral-600 mt-3">v{s.version}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
