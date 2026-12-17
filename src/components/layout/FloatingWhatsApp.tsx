import { Link, useLocation } from "react-router-dom";

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  if (pathname === "/commander") return null;
  return (
    <Link
      to="/commander"
      className="fixed bottom-5 right-5 z-30 rounded-full bg-prune px-6 py-3 text-pierre shadow-lg transition-colors hover:bg-encre"
    >
      Commander sur WhatsApp
    </Link>
  );
}
