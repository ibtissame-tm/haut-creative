import { useState } from "react";

const WHATSAPP_NUMBER  = "212600000000";
const WHATSAPP_MESSAGE = "Bonjour, je souhaite passer une commande.";

const SOCIAL_LINKS = {
  instagram : "https://instagram.com/votrecompte",
  facebook  : "https://facebook.com/votrecompte",
  threads   : "https://threads.net/@votrecompte",
  email     : "mailto:contact@votreimprimerie.ma",
};

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}
function ThreadsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 013.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.583-1.309-.88-2.366-.89h-.029c-.747 0-1.977.199-2.957 1.451l-1.63-1.194c1.347-1.84 3.186-2.784 5.332-2.784h.046c3.268.028 5.199 2.023 5.487 5.505.257.072.502.153.733.245 1.155.446 2.103 1.161 2.724 2.593.88 2.023.982 5.153-1.39 7.461-1.763 1.724-3.92 2.479-6.997 2.5z"/>
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  );
}

function ReservationModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200 w-full max-w-lg overflow-hidden animate-modalIn border border-gray-100">
        <div className="bg-gray-950 px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-white text-xl font-black tracking-tight">Réserver une commande</h2>
            <p className="text-gray-400 text-sm mt-0.5">Nous vous contactons sous 24h</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <form className="p-6 space-y-4 bg-gray-50/50"
          onSubmit={(e) => { e.preventDefault(); alert("Réservation envoyée !"); onClose(); }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Prénom *</label>
              <input required type="text" placeholder="Youssef"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"/>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Nom *</label>
              <input required type="text" placeholder="Alami"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"/>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Téléphone *</label>
            <input required type="tel" placeholder="+212 6XX XXX XXX"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"/>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Email</label>
            <input type="email" placeholder="vous@email.com"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"/>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Service souhaité *</label>
            <select required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all">
              <option value="">Choisir un service…</option>
              <option>Impression Offset</option>
              <option>Impression Numérique</option>
              <option>Grand Format</option>
              <option>Cartes de Visite</option>
              <option>Brochures & Flyers</option>
              <option>Packaging</option>
              <option>Signalétique</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Détails</label>
            <textarea rows={3} placeholder="Quantité, format, délai souhaité…"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all resize-none"/>
          </div>
          <button type="submit"
            className="w-full bg-gray-950 hover:bg-gray-800 text-white font-bold py-3 rounded-xl transition-all hover:scale-[1.02] text-sm">
            Envoyer ma réservation →
          </button>
        </form>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [showModal, setShowModal] = useState(false);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  const SOCIALS = [
    { href: SOCIAL_LINKS.instagram, Icon: InstagramIcon, label: "Instagram" },
    { href: SOCIAL_LINKS.facebook,  Icon: FacebookIcon,  label: "Facebook"  },
    { href: SOCIAL_LINKS.threads,   Icon: ThreadsIcon,   label: "Threads"   },
    { href: SOCIAL_LINKS.email,     Icon: EmailIcon,     label: "Email"     },
  ];

  return (
    <>
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-white">

        {/* Fond dégradé très doux blanc → gris clair */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-red-50/30" />

        {/* Cercles décoratifs doux en arrière-plan */}
        <div className="absolute top-[-80px] right-[-80px] w-[420px] h-[420px] rounded-full bg-red-50 blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full bg-gray-100 blur-3xl opacity-80 pointer-events-none" />

        {/* Grille de points décorative */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "radial-gradient(#111 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        {/* Barre rouge gauche — signature marque */}
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-red-600 via-red-500 to-red-600/30" />

        {/* Image de fond — remplacez /hero-bg.jpg */}
        {/* Si vous avez une image, décommentez :
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-8"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }} /> */}

        {/* Contenu */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 w-full py-4">
          <div className="max-w-2xl">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-500 text-xs font-bold px-4 py-1.5 rounded-full mb-7 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Imprimerie professionnelle — Maroc
            </div>

            {/* Titre */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-black text-gray-950 leading-[1.08] tracking-tight mb-6">
              Donnez vie à vos{" "}
              <span className="text-red-600">idées</span>
              <br />avec une impression
              <br />
              <span className="relative inline-block">
                parfaite.
                <span className="absolute -bottom-1 left-0 w-3/4 h-[3px] bg-red-600 rounded-full" />
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
              Flyers, cartes de visite, brochures, packaging et grand format —
              réalisés avec précision et livrés rapidement.{" "}
              <span className="text-gray-800 font-semibold">Votre image mérite le meilleur.</span>
            </p>

            {/* Boutons */}
            <div className="flex flex-wrap gap-3 mb-12">

              {/* 1 — WhatsApp */}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-red-600 hover:bg-red-700
                  text-white font-bold text-sm px-7 py-3.5 rounded-full
                  shadow-lg shadow-red-200 hover:shadow-red-300
                  transition-all duration-200 hover:scale-105">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Commander maintenant
              </a>

              {/* 2 — Formulaire */}
              <button onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2.5 bg-gray-950 hover:bg-gray-800
                  text-white font-bold text-sm px-7 py-3.5 rounded-full
                  shadow-lg shadow-gray-200 transition-all duration-200 hover:scale-105">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
                Réserver une commande
              </button>

              {/* 3 — Portfolio transparent */}
              <a href="/portfolio"
                className="inline-flex items-center gap-2.5
                  border-2 border-gray-200 hover:border-red-300
                  text-gray-600 hover:text-red-600
                  bg-white hover:bg-red-50
                  font-bold text-sm px-7 py-3.5 rounded-full
                  transition-all duration-200 hover:scale-105 shadow-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Voir le portfolio
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-0 border-t border-gray-100 -translate-y-7">
              {[
                { value: "500+", label: "Clients satisfaits" },
                { value: "10 ans", label: "D'expérience" },
                { value: "24h", label: "Délai express" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-gray-950">{s.value}</div>
                  <div className="text-xs text-gray-400 font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Réseaux — desktop droite */}
        <div className="absolute right-7 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-3">
          <div className="w-px h-14 bg-gray-200" />
          {SOCIALS.map(({ href, Icon, label }) => (
            <a key={label} href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer" aria-label={label}
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-red-600
                border border-gray-200 hover:border-red-600
                text-gray-500 hover:text-white
                flex items-center justify-center
                transition-all duration-200 hover:scale-110">
              <Icon />
            </a>
          ))}
          <div className="w-px h-14 bg-gray-200" />
        </div>

        {/* Réseaux — mobile bas */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex lg:hidden items-center gap-2.5">
          {SOCIALS.map(({ href, Icon, label }) => (
            <a key={label} href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer" aria-label={label}
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-red-600
                border border-gray-200 text-gray-500 hover:text-white
                flex items-center justify-center transition-all">
              <Icon />
            </a>
          ))}
        </div>

        {/* Flèche scroll */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 hidden lg:block animate-bounce">
          <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </div>
      </section>

      {showModal && <ReservationModal onClose={() => setShowModal(false)} />}

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modalIn { animation: modalIn 0.22s ease-out both; }
      `}</style>
    </>
  );
}