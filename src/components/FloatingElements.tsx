import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL, GOOGLE_FORM_URL } from "@/lib/constants";

export const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-20 md:bottom-6 right-4 z-50 w-14 h-14 bg-whatsapp rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="w-7 h-7 text-primary-foreground" fill="currentColor" />
  </a>
);

export const MobileBottomBar = () => (
  <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-orange p-3">
    <a
      href={GOOGLE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block text-center text-secondary-foreground font-bold text-sm"
    >
      Get Free Counselling →
    </a>
  </div>
);
