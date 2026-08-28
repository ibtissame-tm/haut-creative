import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { MessageCircle, ClipboardList } from "lucide-react";

export default function HowToOrder() {
  const { t } = useTranslation();
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipRef = useRef(null);
  const buttonRef = useRef(null);

  // Fermer le tooltip quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target) && 
          buttonRef.current && !buttonRef.current.contains(event.target)) {
        setShowTooltip(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fonction pour afficher le tooltip au clic
  const toggleTooltip = () => {
    setShowTooltip(!showTooltip);
  };

  return (
    <>
      <section className="py-14 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
        {/* Background Glow */}
        <div
          className="
            absolute
            top-0
            right-0
            w-96
            h-96
            bg-red-100
            rounded-full
            blur-3xl
            opacity-30
          "
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header */}

          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <div
              className="
                inline-flex
                items-center
                gap-2
                bg-red-500/10
                border
                border-red-500/20
                text-red-600
                text-xs
                font-bold
                px-4
                py-1.5
                rounded-full
                uppercase
                tracking-widest
                mb-5
              "
            >
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              {t("howToOrder.badge")}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black leading-tight">
              {t("howToOrder.title.part1")}
              <span className="text-red-600">
                {" "}{t("howToOrder.title.part2")}
              </span>
            </h2>

            <p className="mt-4 sm:mt-5 text-gray-600 text-base sm:text-lg">
              {t("howToOrder.description")}
            </p>
          </div>

          {/* Cards */}

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* WhatsApp */}

            <div
              className="
                group
                bg-white
                border
                border-gray-100
                hover:border-green-200
                rounded-3xl
                p-6
                sm:p-8
                shadow-sm
                hover:shadow-2xl
                hover:shadow-green-500/10
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-14
                  h-14
                  sm:w-16
                  sm:h-16
                  rounded-2xl
                  bg-green-100
                  text-green-600
                  flex
                  items-center
                  justify-center
                  mb-5
                  sm:mb-6
                  group-hover:bg-green-600
                  group-hover:text-white
                  transition-all
                  duration-300
                "
              >
                <MessageCircle size={30} className="sm:hidden" />
                <MessageCircle size={32} className="hidden sm:block" />
              </div>

              <span className="text-red-600 font-bold text-sm uppercase">
                {t("howToOrder.method1.badge")}
              </span>

              <h3 className="text-xl sm:text-2xl font-black mt-2 mb-3 sm:mb-4">
                {t("howToOrder.method1.title")}
              </h3>

              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                {t("howToOrder.method1.description")}
              </p>

              <ul className="space-y-2 mb-8 text-gray-700 text-sm sm:text-base">
                <li>✓ {t("howToOrder.method1.features.0")}</li>
                <li>✓ {t("howToOrder.method1.features.1")}</li>
                <li>✓ {t("howToOrder.method1.features.2")}</li>
              </ul>

              <a
                href="https://wa.me/+212603294070"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  bg-green-500
                  hover:bg-green-600
                  text-white
                  font-bold
                  px-6
                  py-3
                  min-h-[44px]
                  rounded-full
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                {t("howToOrder.method1.button")}
              </a>
            </div>

            {/* Réservation avec Tooltip au clic */}

            <div
              className="
                group
                bg-white
                border
                border-gray-100
                hover:border-red-200
                rounded-3xl
                p-6
                sm:p-8
                shadow-sm
                hover:shadow-2xl
                hover:shadow-red-500/10
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-14
                  h-14
                  sm:w-16
                  sm:h-16
                  rounded-2xl
                  bg-red-100
                  text-red-600
                  flex
                  items-center
                  justify-center
                  mb-5
                  sm:mb-6
                  group-hover:bg-red-600
                  group-hover:text-white
                  transition-all
                  duration-300
                "
              >
                <ClipboardList size={30} className="sm:hidden" />
                <ClipboardList size={32} className="hidden sm:block" />
              </div>

              <span className="text-red-600 font-bold text-sm uppercase">
                {t("howToOrder.method2.badge")}
              </span>

              <h3 className="text-xl sm:text-2xl font-black mt-2 mb-3 sm:mb-4">
                {t("howToOrder.method2.title")}
              </h3>

              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                {t("howToOrder.method2.description")}
              </p>

              <ul className="space-y-2 mb-8 text-gray-700 text-sm sm:text-base">
                <li>✓ {t("howToOrder.method2.features.0")}</li>
                <li>✓ {t("howToOrder.method2.features.1")}</li>
                <li>✓ {t("howToOrder.method2.features.2")}</li>
              </ul>

              {/* Bouton avec Tooltip au clic */}
              <div className="relative inline-block">
                <button
                  ref={buttonRef}
                  onClick={toggleTooltip}
                  className="
                    relative
                    bg-red-600
                    hover:bg-red-700
                    text-white
                    font-bold
                    px-6
                    py-3
                    min-h-[44px]
                    rounded-full
                    transition-all
                    duration-300
                    hover:scale-105
                    shadow-lg
                    shadow-red-600/20
                    cursor-pointer
                    overflow-visible
                  "
                >
                  {t("howToOrder.method2.button")}
                  
                  {/* Badge "Bientôt disponible" sur le bouton */}
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-[8px] font-bold px-1.5 py-0.5 rounded-full animate-pulse border border-white/30">
                    {t("common.comingSoon")}
                  </span>
                </button>

                {/* Tooltip — largeur contrainte au viewport pour ne jamais déborder sur mobile */}
                {showTooltip && (
                  <div 
                    ref={tooltipRef}
                    className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4
                      w-[min(20rem,calc(100vw-2rem))]
                      z-50 animate-fadeUp"
                  >
                    {/* Flèche du tooltip */}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-white rotate-45 border-b border-r border-gray-200 shadow-lg"></div>
                    
                    {/* Contenu du tooltip */}
                    <div className="bg-white rounded-2xl shadow-2xl shadow-gray-900/30 border border-gray-200 p-5 sm:p-6 relative overflow-hidden">
                      {/* Décoration fond */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-50/50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                      
                      <div className="flex items-start gap-4 relative">
                        {/* Icône */}
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shrink-0 shadow-lg shadow-yellow-500/25">
                          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-gray-900 mb-1">
                            {t("common.comingSoon")}
                          </p>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {t("common.reserveUnavailable")}
                          </p>
                          
                          {/* Séparateur */}
                          <div className="my-3 h-px bg-gradient-to-r from-yellow-200 via-gray-200 to-transparent"></div>
                          
                          {/* Suggestion WhatsApp */}
                          <div className="flex items-center gap-2 bg-green-50/50 rounded-xl px-3 py-2 border border-green-100/50">
                            <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            <span className="text-xs text-gray-600 font-medium">
                              {t("common.contactWhatsApp")}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Bouton fermer */}
                      <button 
                        onClick={() => setShowTooltip(false)}
                        className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .animate-fadeUp { animation: fadeUp 0.25s ease-out both; }
      `}</style>
    </>
  );
}