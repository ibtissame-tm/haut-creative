import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import logo from "../assets/2.png";

const WHATSAPP_NUMBER  = "+212603294070";
const WHATSAPP_MESSAGE = "Bonjour, je souhaite passer une commande.";

const LANGUAGES = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية",  flag: "🇲🇦" },
  { code: "en", label: "English",  flag: "🇬🇧" },
];

// Catégories — clé pointe vers categories.* dans les JSON
const CATEGORIES = [
  {
    key: "paper",
    slug: "papeterie-supports-marketing",
  },
  {
    key: "textile",
    slug: "textile-personnalise",
  },
  {
    key: "objects",
    slug: "objets-personnalises",
  },
  {
    key: "stickers",
    slug: "stickers-etiquettes",
  },
  {
    key: "signage",
    slug: "signaletique-publicite",
  },
  {
    key: "packaging",
    slug: "packaging-emballage-sacs-personnalises",
  },
];

// ─── WhatsApp Button ────────────────────────────────────────────────────────
function WhatsAppButton({ className = "" }) {
  const { t } = useTranslation();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 bg-red-600 hover:bg-red-700
        text-white text-sm font-bold px-5 py-2.5 rounded-full
        shadow-md shadow-red-200 transition-all duration-200
        hover:scale-105 min-h-[44px] ${className}`}>
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {t("navbar.order")}
    </a>
  );
}

// ─── Sélecteur de langue ────────────────────────────────────────────────────
function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES[0];

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    document.documentElement.lang = code;
    document.documentElement.dir  = code === "ar" ? "rtl" : "ltr";
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1.5 text-sm font-semibold text-gray-600
          hover:text-red-600 px-2.5 py-2 min-h-[40px] rounded-lg hover:bg-red-50 transition-colors border border-gray-200 hover:border-red-200">
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline text-xs font-bold">{current.code.toUpperCase()}</span>
        <svg className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden w-36 z-50">
          {LANGUAGES.map((lang) => (
            <button key={lang.code} onClick={() => changeLanguage(lang.code)}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 min-h-[44px] text-sm text-left transition-colors ${
                lang.code === current.code
                  ? "text-red-600 font-bold bg-red-50"
                  : "text-gray-700 hover:bg-red-50 hover:text-red-600"
              }`}>
              <span>{lang.flag}</span>
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Dropdown Services/Catégories ───────────────────────────────────────────
function ServicesDropdown({ isOpen, onToggle, onClose }) {
  const { t } = useTranslation();
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    if (isOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, onClose]);

  return (
    <div className="relative" ref={ref}>
      <button onClick={onToggle}
        className={`flex items-center gap-1 text-sm font-semibold px-1 py-2 transition-colors duration-150 ${
          isOpen ? "text-red-600" : "text-gray-900 hover:text-red-600"
        }`}>
        {t("navbar.services")}
        <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 z-50 animate-fadeDown w-[92vw] max-w-[420px]">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-100 rotate-45" />
          <div className="relative bg-white rounded-2xl border border-gray-100 shadow-2xl p-4 max-h-[70vh] overflow-y-auto">
            {/* Lien voir tous */}
            <a href="/services" onClick={onClose}
              className="flex items-center justify-between mb-3 px-3 py-2.5 min-h-[44px] rounded-xl bg-red-600 hover:bg-red-700 transition-colors group">
              <span className="text-sm font-bold text-white">{t("navbar.allServices")}</span>
              <svg className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            {/* Catégories en grille */}
            <div className="grid grid-cols-2 gap-1.5">
              {CATEGORIES.map((cat) => (
                <a key={cat.slug} href={`/services/${cat.slug}`} onClick={onClose}
                  className="flex items-center gap-2 px-3 py-3 min-h-[44px] rounded-xl border border-gray-100
                    hover:border-red-200 hover:bg-red-50 transition-all duration-150 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover:bg-red-600 shrink-0 transition-colors" />
                  <span className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors leading-tight">
                    {t(`categories.${cat.key}`)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Mobile Accordion ───────────────────────────────────────────────────────
function MobileAccordion({ labelKey, items, onClose }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between py-3 px-3 min-h-[44px] rounded-xl text-sm font-semibold
          text-gray-900 hover:bg-red-50 hover:text-red-600 transition-colors">
        {t(labelKey)}
        <svg className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180 text-red-600" : "text-gray-400"}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="mt-1 mb-2 ml-3 border-l-2 border-red-100 pl-3 space-y-1 max-h-64 overflow-y-auto">
          <a href="/services" onClick={onClose}
            className="flex items-center gap-2 py-2 min-h-[40px] text-sm font-bold text-red-600 hover:text-red-700">
            → {t("navbar.allServices")}
          </a>
          {items.map((item) => (
            <a key={item.slug} href={`/services/${item.slug}`} onClick={onClose}
              className="block py-2.5 px-3 min-h-[44px] rounded-lg text-sm text-gray-700 border border-gray-100
                hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-all">
              {t(`categories.${item.key}`)}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Navbar Principale ──────────────────────────────────────────────────────
export default function Navbar() {
  const { t } = useTranslation();
  const [openMenu, setOpenMenu]     = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = (key) => setOpenMenu((prev) => (prev === key ? null : key));
  const close  = ()    => setOpenMenu(null);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Empêche le scroll du body quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">

          {/* Logo — bien plus grand que la barre (h-16), déborde légèrement en haut/bas, c'est voulu */}
          <a href="/" className="shrink-0 hover:opacity-90 transition-opacity">
            <img
              src={logo}
              alt="Haute Creative"
              className="h-40 sm:h-44 w-auto object-contain"
            />
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="/" className="text-sm font-semibold text-gray-900 hover:text-red-600 transition-colors">
              {t("navbar.home")}
            </a>
            <ServicesDropdown
              isOpen={openMenu === "services"}
              onToggle={() => toggle("services")}
              onClose={close}
            />
            <a href="/contact" className="text-sm font-semibold text-gray-900 hover:text-red-600 transition-colors">
              {t("navbar.contact")}
            </a>
          </div>

          {/* Droite : langue + CTA + hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher />
            <WhatsAppButton className="hidden sm:inline-flex" />
            <button onClick={() => setMobileOpen((p) => !p)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 transition-colors" aria-label="Menu">
              {mobileOpen
                ? <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              }
            </button>
          </div>
        </div>

        {/* Mobile Menu — hauteur plafonnée + scroll interne pour ne jamais couper les derniers items */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 pb-5 pt-3 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain">
            <a href="/" onClick={() => setMobileOpen(false)}
              className="block py-3 px-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-900 hover:bg-red-50 hover:text-red-600 transition-colors">
              {t("navbar.home")}
            </a>
            <MobileAccordion 
              labelKey="navbar.services" 
              items={CATEGORIES} 
              onClose={() => setMobileOpen(false)} 
            />
            <a href="/contact" onClick={() => setMobileOpen(false)}
              className="block py-3 px-3 min-h-[44px] rounded-xl text-sm font-semibold text-gray-900 hover:bg-red-50 hover:text-red-600 transition-colors">
              {t("navbar.contact")}
            </a>
            <div className="pt-3 flex items-center gap-3">
              <WhatsAppButton className="flex-1 justify-center" />
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @keyframes fadeDown {
          from { opacity:0; transform:translateY(-8px) translateX(-50%); }
          to   { opacity:1; transform:translateY(0)  translateX(-50%); }
        }
        .animate-fadeDown { animation: fadeDown 0.18s ease-out both; }
      `}</style>
    </>
  );
}