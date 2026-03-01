import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-6xl font-bold text-zinc-900 dark:text-white">404</h1>
      <p className="mt-4 text-lg text-zinc-500">Pagina no encontrada</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
