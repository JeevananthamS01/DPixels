
"use client";

const WHATSAPP_NUMBER = "919876543210";

export default function WhatsAppButton() {
    return (
        <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            title="Chat with us on WhatsApp"
            className="whatsapp-float fixed bottom-6 left-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:scale-110 md:bottom-8 md:left-8"
        >
            <svg
                viewBox="0 0 32 32"
                fill="#fff"
                className="h-8 w-8"
                aria-hidden="true"
            >
                <path d="M16.04 2.67A13.26 13.26 0 0 0 4.65 22.75L2.8 29.33l6.73-1.76a13.3 13.3 0 0 0 6.5 1.7h.01A13.3 13.3 0 0 0 16.04 2.67Zm0 24.18h-.01a11 11 0 0 1-5.6-1.53l-.4-.24-3.99 1.04 1.06-3.88-.26-.4a10.97 10.97 0 1 1 9.2 5.01Zm6.02-8.22c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.39.25-.72.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.5.14-.66.15-.14.33-.39.5-.58.16-.2.22-.33.33-.55.11-.22.05-.41-.03-.58-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.13-1.15 2.75 0 1.62 1.18 3.18 1.34 3.4.17.22 2.32 3.54 5.63 4.97.79.34 1.4.54 1.88.69.79.25 1.51.21 2.08.13.63-.09 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.14-.3-.22-.63-.38Z" />
            </svg>
        </a>
    );
}
