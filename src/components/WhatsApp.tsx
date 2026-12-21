import { translations, type Language } from "../translations";

type WhatsAppProps = {
  padding: number;
  fixed?: boolean;
  language: Language;
};

const WhatsApp = ({ padding, fixed = true, language }: WhatsAppProps) => {
  const label = translations[language].openWhatsApp;
  return (
    <a
      className={`whatsapp-link ${fixed ? "fixed bottom-8 right-8 " : ""}bg-green-500 rounded-full`}
      style={
        fixed
          ? { padding: `calc(var(--spacing, 0.25rem) * ${padding})` }
          : undefined
      }
      aria-label={label}
      href="https://wa.me/972549229952"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21l1.5-4.5a9 9 0 1 1 3 3L3 21Z" />
        <path d="M9 7.5c-.8 0-1.5.7-1.5 1.5 0 3.3 4.2 7.5 7.5 7.5.8 0 1.5-.7 1.5-1.5l-2.5-1.5-1 1a8 8 0 0 1-3.5-3.5l1-1L9 7.5Z" />
      </svg>
      <span className="whatsapp-tooltip" aria-hidden="true">
        {label}
      </span>
    </a>
  );
};

export default WhatsApp;
