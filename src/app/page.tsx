export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between px-4 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-[calc(env(safe-area-inset-top)+1.5rem)]">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-400">
              Asistente personal
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              AlfredOS
            </h1>
          </div>
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            PWA
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151921] p-4 space-y-2">
          <h2 className="text-sm font-semibold text-white">
            Panel inicial
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Espacio de seguimiento diario optimizado para iPhone.
          </p>
        </div>
      </section>

      <footer className="text-center text-xs text-zinc-500">
        AlfredOS
      </footer>
    </main>
  );
}
