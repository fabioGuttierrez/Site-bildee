'use client';

import { MessageCircle } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

export function WhatsAppFab() {
  return (
    <a
      href={COMPANY.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Entre em contato via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
