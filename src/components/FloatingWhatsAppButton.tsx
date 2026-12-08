import { SALON_CONFIG, buildWhatsAppUrl } from '../config/salonConfig';

export function FloatingWhatsAppButton() {
  const whatsAppUrl = buildWhatsAppUrl(SALON_CONFIG.defaultWhatsAppMessage);

  return (
    <a
      href={whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Maa Arbuda Beauty Parlour on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white p-3.5 sm:px-4 sm:py-3.5 shadow-[0_10px_28px_rgba(37,211,102,0.35)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.45)] transition-all duration-200 hover:-translate-y-0.5 ring-2 ring-white min-w-[52px] min-h-[52px]"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.295.6 4.534 1.74 6.506L3.1 29l6.678-1.75A12.93 12.93 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3Zm0 23.816a10.76 10.76 0 0 1-5.495-1.504l-.394-.234-3.963 1.038 1.058-3.862-.257-.409A10.76 10.76 0 0 1 5.184 16c0-5.964 4.853-10.816 10.818-10.816 5.964 0 10.814 4.852 10.814 10.816 0 5.964-4.85 10.816-10.814 10.816Zm5.933-8.103c-.325-.163-1.923-.949-2.221-1.057-.298-.108-.515-.163-.732.163-.217.325-.84 1.057-1.03 1.274-.19.217-.38.244-.705.081-.325-.163-1.373-.506-2.615-1.613-.967-.862-1.62-1.927-1.81-2.252-.19-.325-.02-.501.142-.663.147-.146.325-.38.488-.57.163-.19.217-.325.325-.542.108-.217.054-.407-.027-.57-.081-.163-.732-1.763-1.003-2.414-.264-.635-.533-.548-.732-.559-.189-.009-.407-.011-.624-.011-.217 0-.569.081-.867.407-.298.325-1.138 1.112-1.138 2.712s1.165 3.146 1.328 3.363c.163.217 2.293 3.501 5.554 4.91.776.335 1.382.535 1.854.685.779.247 1.488.212 2.049.129.625-.093 1.923-.786 2.194-1.545.271-.759.271-1.41.19-1.545-.081-.136-.298-.217-.623-.38Z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold pr-1 whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
