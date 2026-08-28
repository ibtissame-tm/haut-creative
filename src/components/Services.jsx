import { useTranslation } from "react-i18next";

const CATEGORIES = [
  {
    key: "paper",
    slug: "papeterie-supports-marketing",
    img: "/images/categories/5.jpeg",
  },
  {
    key: "textile",
    slug: "textile-personnalise",
    img: "/images/categories/1.jpeg",
  },
  {
    key: "personalizedObjects",
    slug: "objets-personnalises",
    img: "/images/categories/2.jpeg",
  },
  {
    key: "stickersLabels",
    slug: "stickers-etiquettes",
    img: "/images/categories/3.jpeg",
  },
  {
    key: "signage",
    slug: "signaletique-publicite",
    img: "/images/categories/6.jpeg",
  },
  {
    key: "packaging",
    slug: "packaging-emballage-sacs-personnalises",
    img: "/images/categories/4.jpeg",
  },
];

function CategoryCard({ catKey, slug, img, index }) {
  const { t } = useTranslation();

  return (
    <a href={`/services/${slug}`}
      className="group block relative rounded-2xl overflow-hidden bg-gray-100
        border border-gray-100 hover:border-red-200
        transition-all duration-300 hover:-translate-y-1
        hover:shadow-xl hover:shadow-gray-200/80">

      {/* ── Image pleine hauteur ── */}
      <div className="relative w-full h-40 sm:h-56 overflow-hidden">
        <img
          src={img}
          alt={t(`categories.${catKey}`)}
          className="w-full h-full object-cover
            transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        {/* Placeholder si image absente */}
        <div className="hidden w-full h-full bg-gradient-to-br from-gray-100 to-gray-200
          items-center justify-center">
          <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </div>

        {/* Numéro en haut à droite — léger, sur l'image */}
        <span className="absolute top-3 right-3 text-xs font-black text-white/70
          bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* ── Bas de la carte : nom + bouton ── */}
      <div className="bg-white px-3 sm:px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
        <h3 className="text-xs sm:text-sm font-black text-gray-900 leading-tight
          group-hover:text-red-600 transition-colors duration-200">
          {t(`categories.${catKey}`)}
        </h3>

        {/* Bouton voir plus */}
        <span className="shrink-0 inline-flex items-center gap-1.5
          text-xs font-bold text-red-600
          bg-red-50 group-hover:bg-red-600 group-hover:text-white
          px-3 py-1.5 min-h-[32px] rounded-full border border-red-100 group-hover:border-red-600
          transition-all duration-200 whitespace-nowrap">
          {t("common.viewMore")}
          <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>
        </span>
      </div>

      {/* Barre rouge bas — indicateur hover */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600
        scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </a>
  );
}

export default function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section className="relative pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24 bg-gray-50 overflow-hidden">

      {/* Décos fond */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-white rounded-full blur-3xl opacity-80 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* ── Header centré ── */}
        <div className="text-center mb-10 sm:mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100
            text-red-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            {t("servicesSection.badge")}
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 leading-tight">
            {t("servicesSection.title")}
            <span className="text-red-600"> {t("servicesSection.titleHighlight")}</span>
          </h2>

          <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {t("servicesSection.description")}
          </p>
        </div>

        {/* ── Grille ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard
              key={cat.slug}
              catKey={cat.key}
              slug={cat.slug}
              img={cat.img}
              index={i}
            />
          ))}
        </div>

        {/* CTA supprimé - plus de "Voir tous les services" */}

      </div>
    </section>
  );
}