const JUMP = [
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#processo', label: 'Processo' },
  { href: '/#tecnologias', label: 'Tecnologias' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#contato', label: 'Contato' },
] as const;

export function MobileJumpNav() {
  return (
    <nav
      aria-label="Seções"
      className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-30 border-y border-white/10 bg-[#070b14] lg:hidden"
    >
      <div className="flex justify-between gap-3 overflow-x-auto px-4 py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {JUMP.map((item) => (
          <a key={item.href} href={item.href} className="shrink-0 py-1 text-sm text-slate-300">
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
