import { Phone, MessageCircle, MapPin } from "lucide-react";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/919440701730"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition"
      >
        <MessageCircle size={24} />
      </a>

      <a
        href="tel:+919440701730"
        className="w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition"
      >
        <Phone size={24} />
      </a>

      <a
        href="https://maps.google.com/?q=B3+Cafe+Vijayawada"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition"
      >
        <MapPin size={24} />
      </a>
    </div>
  );
};

export default FloatingButtons;