import { useTranslation } from "react-i18next";
import logo from "../assets/2.png";

export default function Footer({ logoSrc = "src/assets" }) {
  const { t } = useTranslation();

  const WHATSAPP = "https://wa.me/+212603294070?text=Bonjour%2C%20je%20souhaite%20commander.";

  const SERVICES = [
    { key: "paper", slug: "papeterie-supports-marketing" },
    { key: "textile", slug: "textile-personnalise" },
    { key: "personalizedObjects", slug: "objets-personnalises" },
    { key: "stickersLabels", slug: "stickers-etiquettes" },
    { key: "signage", slug: "signaletique-publicite" },
    { key: "packaging", slug: "packaging-emballage-sacs-personnalises" },
  ];

  const LINKS = [
    { label: "home", href: "/" },
    { label: "services", href: "/services" },
    { label: "contact", href: "/contact" },
  ];

  const SOCIALS = [
    {
      label: "Instagram",
      href: "https://instagram.com/hautepub",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/101158672387631/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      label: "Threads",
      href: "https://threads.net/@hautepub",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 013.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.583-1.309-.88-2.366-.89h-.029c-.747 0-1.977.199-2.957 1.451l-1.63-1.194c1.347-1.84 3.186-2.784 5.332-2.784h.046c3.268.028 5.199 2.023 5.487 5.505.257.072.502.153.733.245 1.155.446 2.103 1.161 2.724 2.593.88 2.023.982 5.153-1.39 7.461-1.763 1.724-3.92 2.479-6.997 2.5z"/>
        </svg>
      ),
    },
    {
      label: "Email",
      href: "mailto:contact@votreimprimerie.ma",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-black text-white relative overflow-hidden">

      {/* Glow décoratif rouge */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── Bande rouge top ── */}
      <div className="h-1 w-full bg-gradient-to-r from-red-700 via-red-600 to-red-500" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 sm:py-14">

        {/* ── Grille principale ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 sm:gap-10 mb-8 sm:mb-14">

          {/* Colonne 1 — Logo + description */}
          <div className="col-span-2 lg:col-span-2">

            {logoSrc ? (
              // ✅ Logo avec fond semi-transparent pour le rendre visible sur fond noir
              <div className="mb-4 p-3 bg-white/5 rounded-xl border border-white/10 inline-block backdrop-blur-sm">
                <img
                  src={logo}
                  alt="PB Haute Creative"
                  className="h-11 sm:h-14 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="mb-4">
                <span className="text-2xl font-black tracking-tight">
                  <span className="text-red-600">PB</span>
                  <span className="text-white ml-2">HAUTE CREATIVE</span>
                </span>

                <div className="text-[10px] text-red-500 font-semibold tracking-widest uppercase mt-1">
                  {t("footer.tagline")}
                </div>
              </div>
            )}

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-5">
              {t("footer.description")}
            </p>

            {/* WhatsApp */}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2.5
                bg-green-500
                hover:bg-green-600
                text-white
                text-sm
                font-bold
                px-6
                py-3
                min-h-[44px]
                rounded-full
                shadow-lg
                transition-all
                duration-200
                hover:scale-105
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 shrink-0"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>

              {t("footer.whatsappButton")}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-3">
              {t("footer.navigation")}
            </h4>

            <ul className="space-y-0.5 mb-5">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="
                      text-gray-400
                      text-sm
                      hover:text-red-500
                      transition-colors
                      duration-150
                      flex
                      items-center
                      gap-2
                      group
                      py-1
                      min-h-[32px]
                    "
                  >
                    <span className="w-1 h-1 rounded-full bg-red-600/50 group-hover:bg-red-500 transition-colors" />
                    {t(`footer.links.${l.label}`)}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-3">
              {t("footer.services")}
            </h4>

            <ul className="space-y-0.5">
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <a
                    href={`/services/${s.slug}`}
                    className="
                      text-gray-400
                      text-sm
                      hover:text-red-500
                      transition-colors
                      duration-150
                      flex
                      items-center
                      gap-2
                      group
                      py-1
                      min-h-[32px]
                    "
                  >
                    <span className="w-1 h-1 rounded-full bg-red-600/50 group-hover:bg-red-500 transition-colors" />
                    {t(`categories.${s.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-3">
              {t("footer.contact")}
            </h4>

            <div className="space-y-1 mb-5">

              <a
                href="tel:+212603294070"
                className="flex items-center gap-3 text-gray-400 text-sm hover:text-red-500 transition-colors py-1"
              >
                +212603294070
              </a>

              <a
                href="mailto:contact@pbcreative.ma"
                className="flex items-center gap-3 text-gray-400 text-sm hover:text-red-500 transition-colors py-1 break-all"
              >
                contact@pbcreative.ma
              </a>

              <div className="text-gray-400 text-sm py-1">
                {t("footer.address")}
              </div>

              <div className="text-gray-400 text-sm py-1">
                {t("footer.hours")}
              </div>

            </div>

            {/* Réseaux */}
            <h4 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-3">
              {t("footer.followUs")}
            </h4>

            <div className="flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-white/10
                    border
                    border-white/10
                    hover:bg-red-600
                    hover:border-red-600
                    flex
                    items-center
                    justify-center
                    text-gray-400
                    hover:text-white
                    transition-all
                    duration-200
                    hover:scale-110
                  "
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">

          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} PB Haute Creative — {t("footer.rights")}
          </p>

          <div className="flex gap-6 text-xs text-gray-500">
            <a
              href="/mentions-legales"
              className="hover:text-red-500 transition-colors"
            >
              {t("footer.legal")}
            </a>

            <a
              href="/confidentialite"
              className="hover:text-red-500 transition-colors"
            >
              {t("footer.privacy")}
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}