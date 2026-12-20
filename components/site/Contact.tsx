'use client';

import { FormEvent, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/site/Reveal';
import { SITE_EMAIL, SITE_SERVICES, SITE_WHATSAPP_DISPLAY, SITE_WHATSAPP_PHONE } from '@/lib/site';
import { getWhatsAppUrl, useWhatsAppUrl } from '@/lib/whatsapp';

type Fields = {
  name: string;
  company: string;
  email: string;
  service: string;
  message: string;
};

const EMPTY: Fields = {
  name: '',
  company: '',
  email: '',
  service: '',
  message: '',
};

function buildMessage(fields: Fields) {
  const service = SITE_SERVICES.find((item) => item.id === fields.service)?.title || fields.service;
  return [
    'Olá, quero falar sobre um projeto com a Codratec.',
    '',
    `Nome: ${fields.name.trim()}`,
    fields.company.trim() ? `Empresa: ${fields.company.trim()}` : null,
    `E-mail: ${fields.email.trim()}`,
    `Serviço: ${service}`,
    '',
    fields.message.trim(),
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export function Contact() {
  const whatsappUrl = useWhatsAppUrl();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [hint, setHint] = useState<string | null>(null);

  const filledUrl = useMemo(() => {
    const text = buildMessage(fields);
    return getWhatsAppUrl(SITE_WHATSAPP_PHONE, text) || whatsappUrl;
  }, [fields, whatsappUrl]);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = 'Informe o seu nome.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = 'Informe um e-mail válido.';
    if (!fields.service) next.service = 'Escolha o serviço de interesse.';
    if (fields.message.trim().length < 12) next.message = 'Descreva o projeto com um pouco mais de detalhe.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHint(null);
    if (!validate()) return;

    const url = getWhatsAppUrl(SITE_WHATSAPP_PHONE, buildMessage(fields));
    if (!url) {
      setHint('Não foi possível abrir o WhatsApp. Use o botão ao lado.');
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
    setHint('Abrimos o WhatsApp com a sua mensagem. O envio acontece lá, não neste formulário.');
  }

  const fieldClass =
    'mt-1.5 w-full rounded-md border border-white/10 bg-[#070b14] px-3 py-3 text-base text-white outline-none transition-colors placeholder:text-slate-500 focus:border-sky-400';

  return (
    <section id="contato" className="scroll-mt-24 bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">Contato</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tem um processo que precisa melhorar?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Vamos entender sua necessidade e encontrar uma solução tecnológica adequada para o seu
            negócio.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-sky-400 px-5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
          >
            Conversar pelo WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-3 font-mono text-sm text-slate-400">{SITE_WHATSAPP_DISPLAY}</p>
          <a href={`mailto:${SITE_EMAIL}`} className="mt-2 inline-block text-sm text-sky-300 hover:text-sky-200">
            {SITE_EMAIL}
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="rounded-xl border border-white/10 bg-[#0d1728] p-5 sm:p-6" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-slate-300">
                Nome
                <input
                  className={fieldClass}
                  value={fields.name}
                  onChange={(event) => update('name', event.target.value)}
                  autoComplete="name"
                  required
                />
                {errors.name && <span className="mt-1 block text-xs text-rose-300">{errors.name}</span>}
              </label>
              <label className="text-sm text-slate-300">
                Empresa
                <input
                  className={fieldClass}
                  value={fields.company}
                  onChange={(event) => update('company', event.target.value)}
                  autoComplete="organization"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm text-slate-300">
              E-mail
              <input
                type="email"
                className={fieldClass}
                value={fields.email}
                onChange={(event) => update('email', event.target.value)}
                autoComplete="email"
                required
              />
              {errors.email && <span className="mt-1 block text-xs text-rose-300">{errors.email}</span>}
            </label>
            <label className="mt-4 block text-sm text-slate-300">
              Serviço de interesse
              <select
                className={fieldClass}
                value={fields.service}
                onChange={(event) => update('service', event.target.value)}
                required
              >
                <option value="">Selecione</option>
                {SITE_SERVICES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
              {errors.service && <span className="mt-1 block text-xs text-rose-300">{errors.service}</span>}
            </label>
            <label className="mt-4 block text-sm text-slate-300">
              Descrição do projeto
              <textarea
                className={`${fieldClass} min-h-32 resize-y`}
                value={fields.message}
                onChange={(event) => update('message', event.target.value)}
                required
              />
              {errors.message && <span className="mt-1 block text-xs text-rose-300">{errors.message}</span>}
            </label>
            <button
              type="submit"
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-slate-950 hover:bg-slate-100"
            >
              Enviar pelo WhatsApp
            </button>
            {hint && <p className="mt-3 text-sm text-slate-300">{hint}</p>}
            <a href={filledUrl} className="sr-only">
              Abrir WhatsApp com a mensagem preenchida
            </a>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
