import { COMPANY, whatsappLink } from '../data/site'
import { Icon } from './Icons'

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        'Hello Ambush Contractors, I found you on your website and would like to chat about a project.',
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Ambush Contractors on WhatsApp at ${COMPANY.phoneDisplay}`}
      className="group fixed bottom-4 right-4 z-[65] flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-3 text-white shadow-[0_10px_28px_-8px_rgba(0,0,0,0.5)] transition-transform hover:scale-[1.03] sm:bottom-6 sm:right-6 sm:px-4"
    >
      <Icon name="whatsapp" className="h-6 w-6 shrink-0" />
      <span className="hidden font-display text-[11px] font-semibold uppercase tracking-[0.1em] sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  )
}
