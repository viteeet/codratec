'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_WHATSAPP_DEFAULT_TEXT, SITE_WHATSAPP_PHONE } from '@/lib/site';
import { useWhatsAppUrl } from '@/lib/whatsapp';

export function WhatsAppFab() {
  const href = useWhatsAppUrl(SITE_WHATSAPP_PHONE, SITE_WHATSAPP_DEFAULT_TEXT);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const contact = document.getElementById('contato');
    if (!contact) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="site-whatsapp-fab fixed z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#1f9d57] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:h-14 sm:w-14"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
