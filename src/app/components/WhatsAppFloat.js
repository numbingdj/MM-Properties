import { FaWhatsapp } from 'react-icons/fa';
import { getWhatsAppUrl } from '@/lib/site-config';

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp />
    </a>
  );
}
