import Link from 'next/link';
import { MarketingShell } from '@/components/MarketingShell';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';

export const metadata = {
  title: 'Privacidade',
  description: 'Política de privacidade da CODRATEC.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <MarketingShell>
      <Header />
      <main className="min-h-dvh overflow-x-clip pb-16 pt-[calc(6.5rem+env(safe-area-inset-top))]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link href="/" className="text-sm text-slate-400 transition-colors hover:text-sky-300">
            ← Voltar ao início
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white">Política de Privacidade</h1>
          <p className="mt-2 text-sm text-slate-400">Última atualização: dezembro de 2026</p>

          <div className="mt-10 space-y-6 text-sm leading-relaxed text-slate-300">
            <section>
              <h2 className="text-lg font-semibold text-white">1. Responsável</h2>
              <p className="mt-2">
                A CODRATEC é uma software house de desenvolvimento de software. Esta política descreve
                como tratamos informações no site codratec.com.br e no contato por WhatsApp ou pelo
                formulário da página.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">2. Dados que podemos receber</h2>
              <p className="mt-2">
                Ao entrar em contato, você pode nos fornecer nome, empresa, e-mail e a descrição do
                projeto. Esses dados são usados para responder ao seu contato e, se for o caso, para a
                prestação de serviços combinados.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">3. Uso dos dados</h2>
              <p className="mt-2">
                Utilizamos os dados de contato para responder mensagens, enviar propostas ou
                informações solicitadas e, quando aplicável, executar projetos ou contratos. Não
                vendemos nem compartilhamos seus dados com terceiros para marketing.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">4. Cookies e tecnologias do site</h2>
              <p className="mt-2">
                O site pode utilizar cookies ou armazenamento local. Você pode ajustar as preferências
                do navegador para limitar ou bloquear cookies.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">5. Seus direitos</h2>
              <p className="mt-2">
                Você pode solicitar acesso, correção ou exclusão dos dados que nos forneceu pelo
                WhatsApp ou pelo e-mail indicados no site.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white">6. Alterações</h2>
              <p className="mt-2">
                Podemos atualizar esta política periodicamente. A data da última atualização fica no
                topo da página.
              </p>
            </section>
            <p className="border-t border-white/10 pt-6 text-slate-400">
              Em caso de dúvidas, fale conosco pelo WhatsApp +55 21 98357-3881 ou pelo e-mail
              victor@codratec.com.br.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </MarketingShell>
  );
}
