export function SiteFooter() {
  return (
    <footer className="bg-zinc-900 py-8 text-sm text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="font-semibold text-zinc-100">🐾 PetAmigo</p>
        <nav className="flex gap-6">
          <a href="#servicos" className="hover:text-white">Serviços</a>
          <a href="#sobre" className="hover:text-white">Sobre</a>
          <a href="#contato" className="hover:text-white">Contato</a>
        </nav>
        <p>© 2026 PetAmigo. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
