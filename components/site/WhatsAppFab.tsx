'use client';

import { MessageCircle } from 'lucide-react';
import { SITE_WHATSAPP_DEFAULT_TEXT, SITE_WHATSAPP_PHONE } from '@/lib/site';
import { useWhatsAppUrl } from '@/lib/whatsapp';

export function WhatsAppFab() {
  const href = useWhatsAppUrl(SITE_WHATSAPP_PHONE, SITE_WHATSAPP_DEFAULT_TEXT);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d57] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))]"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
