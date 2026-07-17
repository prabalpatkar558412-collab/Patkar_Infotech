import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/91XXXXXXXXXX?text=Hello%20Patkar%20Infotech,%20I%20want%20to%20discuss%20a%20project."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Patkar Infotech on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 transition hover:scale-110 hover:bg-emerald-400"
    >
      <MessageCircle size={28} />
    </a>
  );
}