import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">A.L.L.A.N</h1>
      <p className="text-neutral-400 max-w-2xl">
        Plataforma modular de fichas e rolagens de RPG. Adicione sistemas, crie
        personagens e role dados — tudo no navegador.
      </p>
      <div className="flex gap-3">
        <Link
          href="/systems"
          className="px-5 py-2 bg-blue-600 rounded hover:bg-blue-700"
        >
          Ver sistemas
        </Link>
        <Link
          href="/dice"
          className="px-5 py-2 border border-neutral-700 rounded hover:bg-neutral-900"
        >
          Rolar dados
        </Link>
      </div>
    </div>
  );
}
