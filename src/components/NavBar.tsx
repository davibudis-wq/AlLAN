import Link from "next/link";

export function NavBar() {
  return (
    <nav className="border-b border-neutral-800 px-6 py-4 flex items-center gap-6">
      <Link href="/" className="font-bold text-lg tracking-wider">
        A.L.L.A.N
      </Link>
      <div className="flex gap-4 text-sm text-neutral-400">
        <Link href="/systems" className="hover:text-white">
          Sistemas
        </Link>
        <Link href="/dice" className="hover:text-white">
          Dados
        </Link>
      </div>
    </nav>
  );
}
