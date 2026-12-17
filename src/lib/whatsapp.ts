import { site } from "../config/site";

export const whatsappConfigure = /^\d{9,15}$/.test(site.whatsapp);

export const lienWhatsApp = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
