import { WhatsAppIcon } from "@/components/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton(details) {
  return (
    <a
      className="btn wa"
      href={buildWhatsAppUrl(details)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      Send via WhatsApp
    </a>
  );
}
