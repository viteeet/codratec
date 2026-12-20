import Link from 'next/link';
import { CodratecLogo } from '@/components/CodratecLogo';
import {
  SITE_EMAIL,
  SITE_NAV,
  SITE_SERVICES,
  SITE_WHATSAPP_DISPLAY,
  SITE_WHATSAPP_PHONE,
} from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070b14] pb-[max(6rem,calc(env(safe-area-inset-bottom)+5rem))] pt-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <CodratecLogo className="h-7 w-auto max-w-[10.5rem] text-white" />
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Software House</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Software feito para resolver. Sistemas, dados, automação e inteligência artificial para a
            operação da sua empresa.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Navegação</p>
          <ul className="mt-3 space-y-2">
            {SITE_NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-slate-400 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Serviços</p>
          <ul className="mt-3 space-y-2">
            {SITE_SERVICES.map((item) => (
              <li key={item.id}>
                <a href="/#servicos" className="text-sm text-slate-400 hover:text-white">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${SITE_WHATSAPP_PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-sky-300 hover:text-sky-200"
          >
            WhatsApp {SITE_WHATSAPP_DISPLAY}
          </a>
          <a href={`mailto:${SITE_EMAIL}`} className="mt-2 block text-sm text-slate-400 hover:text-white">
            {SITE_EMAIL}
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-white/10 px-4 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} CODRATEC. Software House.</p>
        <Link href="/privacy" className="hover:text-white">
          Privacidade
        </Link>
      </div>
    </footer>
  );
}
