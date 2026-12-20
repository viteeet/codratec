export function HeroDiagram() {
  return (
    <figure className="site-rise border border-white/10 bg-[#0b1220]">
      <figcaption className="border-b border-white/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
        Fluxo de integração
      </figcaption>
      <div className="grid gap-0 sm:grid-cols-[1fr_auto_1fr]">
        <div className="border-b border-white/10 p-4 sm:border-b-0 sm:border-r">
          <p className="font-mono text-[11px] text-sky-300">origem</p>
          <ul className="mt-3 space-y-2 font-mono text-sm text-slate-200">
            <li>planilha</li>
            <li>erp</li>
            <li>atendimento</li>
          </ul>
        </div>
        <div className="flex items-center justify-center border-b border-white/10 px-4 py-3 sm:border-b-0 sm:border-r">
          <span className="font-mono text-xs text-slate-500">api</span>
        </div>
        <div className="p-4">
          <p className="font-mono text-[11px] text-sky-300">sistema</p>
          <ul className="mt-3 space-y-2 font-mono text-sm text-slate-200">
            <li>registro</li>
            <li>regra</li>
            <li>painel</li>
          </ul>
        </div>
      </div>
      <pre className="overflow-x-auto border-t border-white/10 px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-400">
{`POST /integracoes/pedido
→ valida
→ grava
→ avisa a equipe`}
      </pre>
    </figure>
  );
}
