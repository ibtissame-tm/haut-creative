import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ShoppingBag, ArrowRight, MapPin, Truck, Sparkles, Clock, Package, Send, Upload, Users, Award } from "lucide-react";

const WHATSAPP = "+212603294070";

function WaIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function FloatingWhatsApp() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    t("pages.textile.waMessage") || "Bonjour,\nJe souhaite personnaliser du textile.\nMerci de me contacter."
  )}`;

  return (
    <div 
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="block relative group">
        <div className="absolute inset-0 rounded-full bg-green-500 opacity-75 animate-ping"></div>
        <div className={`relative bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`}>
          <div className="flex items-center gap-2.5 sm:gap-3 px-4 py-3 sm:px-5 sm:py-3.5">
            <WaIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className={`font-bold text-sm whitespace-nowrap transition-all duration-300 ${
              isHovered ? 'max-w-xs opacity-100 ml-0' : 'max-w-0 opacity-0 ml-0'
            }`}>
              WhatsApp
            </span>
          </div>
        </div>
        <div className={`absolute bottom-full right-0 mb-3 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}>
          {t("common.contactWhatsApp")}
          <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
        </div>
      </a>
    </div>
  );
}

// ─── Couleurs ──────────────────────────────────────────────────────────────────
const COLORS = [
  { nom: "Rouge",  hex: "#DC2626" },
  { nom: "Bleu",   hex: "#1D4ED8" },
  { nom: "Vert",   hex: "#15803D" },
  { nom: "Jaune",  hex: "#CA8A04" },
  { nom: "Noir",   hex: "#111111" },
  { nom: "Blanc",  hex: "#F9FAFB", border: true },
  { nom: "Gris",   hex: "#6B7280" },
  { nom: "Marron", hex: "#78350F" },
  { nom: "Orange", hex: "#EA580C" },
  { nom: "Rose",   hex: "#DB2777" },
  { nom: "Violet", hex: "#6D28D9" },
];

const PRODUCTS = [
  {
    id: "tshirt-simple",
    category: "tshirt",
    productKey: "tshirtSimple",
    type: "Non imprimé",
    gender: "Homme & Femme",
    price: "100 DH",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: false,
    img: "/images/categories/7.png",
  },
  {
    id: "tshirt-simple-imprime",
    category: "tshirt",
    productKey: "tshirtSimple",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "140 DH",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: true,
    img: "/images/categories/11.png",
  },
  {
    id: "tshirt-oversize",
    category: "tshirt",
    productKey: "tshirtOversize",
    type: "Non imprimé",
    gender: "Homme & Femme",
    price: "130 DH",
    sizes: ["M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: false,
    img: "/images/categories/9.png",
  },
  {
    id: "tshirt-oversize-imprime",
    category: "tshirt",
    productKey: "tshirtOversize",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "150 DH",
    sizes: ["M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: true,
    img: "/images/categories/12.png",
  },
  {
    id: "hoodie-simple",
    category: "hoodie",
    productKey: "hoodieSimple",
    type: "Non imprimé",
    gender: "Homme & Femme",
    price: "140 DH",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: false,
    img: "/images/categories/8.png",
  },
  {
    id: "hoodie-imprime",
    category: "hoodie",
    productKey: "hoodieSimple",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "160 DH",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: true,
    img: "/images/categories/13.png",
  },
  {
    id: "hoodie-oversize",
    category: "hoodie",
    productKey: "hoodieOversize",
    type: "Non imprimé",
    gender: "Homme & Femme",
    price: "170 DH",
    sizes: ["M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: false,
    img: "/images/categories/10.png",
  },
  {
    id: "hoodie-oversize-imprime",
    category: "hoodie",
    productKey: "hoodieOversize",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "200 DH",
    sizes: ["M", "L", "XL", "XXL"],
    colors: COLORS,
    printed: true,
    img: "/images/categories/14.png",
  },
  {
    id: "polo",
    category: "polo",
    productKey: "polo",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "Sur devis",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { nom: "Blanc",       hex: "#F9FAFB", border: true },
      { nom: "Noir",        hex: "#111111" },
      { nom: "Bleu Marine", hex: "#1e3a5f" },
      { nom: "Gris",        hex: "#6B7280" },
      { nom: "Rouge",       hex: "#DC2626" },
    ],
    printed: true,
    minOrder: "Min 5 pcs",
    img: "/images/categories/15.png",
  },
  {
    id: "gilet-securite",
    category: "travail",
    productKey: "giletSecurite",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "Sur devis",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    printed: true,
    img: "/images/categories/16.png",
  },
  {
    id: "combinaison-travail",
    category: "travail",
    productKey: "combinaisonTravail",
    type: "Imprimé",
    gender: "Homme & Femme",
    price: "Sur devis",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [],
    printed: true,
    img: "/images/categories/17.jpg",
  },
  {
    id: "casque-securite",
    category: "travail",
    productKey: "casqueSecurite",
    type: "Imprimé",
    gender: "Taille unique",
    price: "Sur devis",
    sizes: ["Taille unique"],
    colors: [],
    printed: true,
    img: "/images/categories/18.jpg",
  },
  {
    id: "casquette",
    category: "accessoires",
    productKey: "casquette",
    type: "Imprimé",
    gender: "Taille unique",
    price: "Sur devis",
    sizes: ["Taille unique"],
    colors: [],
    printed: true,
    img: "/images/categories/19.jpg",
  },
  {
    id: "chaussettes",
    category: "accessoires",
    productKey: "chaussettes",
    type: "Imprimé",
    gender: "Taille unique",
    price: "Sur devis",
    sizes: ["Taille unique"],
    colors: [],
    printed: true,
    img: "/images/categories/20.png",
  },
];

function ProductCard({ product, onOrder }) {
  const { t } = useTranslation();
  const [imgError, setImgError] = useState(false);
  const [selColor, setSelColor] = useState(product.colors?.length > 0 ? (product.colors.find(c => c.nom === "Noir") || product.colors[0]) : null);
  const [selSize,  setSelSize]  = useState(null);

  const productName = t(`pages.textile.products.${product.productKey}.name`);
  const productDesc = t(`pages.textile.products.${product.productKey}.desc`);

  const waMsg = `Bonjour,\nJe souhaite commander :\n*${productName}*\n${selColor ? `Couleur : ${selColor.nom}\n` : ''}Taille : ${selSize || "à préciser"}\nMerci.`;
  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waMsg)}`;

  const getColorName = (colorNom) => {
    const colorKey = {
      "Rouge": "rouge",
      "Bleu": "bleu",
      "Vert": "vert",
      "Jaune": "jaune",
      "Noir": "noir",
      "Blanc": "blanc",
      "Gris": "gris",
      "Marron": "marron",
      "Orange": "orange",
      "Rose": "rose",
      "Violet": "violet",
      "Bleu Marine": "bleuMarine"
    };
    return t(`pages.textile.colors.${colorKey[colorNom] || colorNom}`);
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-red-200 flex flex-col">

      <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: "3/2" }}>
        {!imgError ? (
          <img
            src={product.img}
            alt={productName}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
            <div className="text-center">
              <Package className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-xs text-gray-400">{productName}</p>
            </div>
          </div>
        )}

        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-col gap-1.5">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full backdrop-blur-sm ${
            product.printed
              ? "bg-red-600/90 text-white"
              : "bg-gray-900/90 text-white"
          }`}>
            {product.type}
          </span>
        </div>

        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3">
          <span className="block bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-black px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-sm border border-gray-100">
            {product.price}
          </span>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="mb-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-gray-900">{productName}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{product.gender}</p>
            </div>
            {product.minOrder && (
              <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full shrink-0">
                {product.minOrder}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1.5 sm:mt-2 leading-relaxed">{productDesc}</p>
        </div>

        {product.colors && product.colors.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                {t("pages.textile.color")}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">{selColor ? getColorName(selColor.nom) : ''}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelColor(c)}
                  title={getColorName(c.nom)}
                  className={`w-6 h-6 rounded-full transition-all duration-200 hover:scale-110 ${
                    selColor?.nom === c.nom ? 'ring-2 ring-offset-2 ring-red-500' : ''
                  }`}
                  style={{
                    backgroundColor: c.hex,
                    border: c.border ? "1.5px solid #d1d5db" : "none",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mb-4">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            {t("pages.textile.size")}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((s, i) => (
              <button
                key={i}
                onClick={() => setSelSize(s)}
                className={`min-w-[36px] px-2 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                  selSize === s
                    ? "bg-red-600 text-white border-red-600 shadow-md"
                    : "bg-white text-gray-600 border-gray-200 hover:border-red-300 hover:text-gray-900"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 mt-auto pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2.5 sm:py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            <WaIcon className="w-3.5 h-3.5 shrink-0" />
            {t("common.order")}
          </a>
          <div className="relative group flex-1">
            <button
              onClick={() => onOrder()}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-xs py-2.5 sm:py-3 rounded-lg transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                <ShoppingBag size={12} />
                {t("common.reserve")}
                <span className="hidden xs:inline text-[8px] uppercase bg-white/20 px-1.5 py-0.5 rounded-full">
                  {t("common.comingSoon")}
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/20 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </button>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 bg-gray-900 text-white text-xs px-4 py-2.5 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 hidden sm:block">
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-lg leading-none">✦</span>
                <span>{t("common.reserveUnavailable")}</span>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2.5 h-2.5 bg-gray-900"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TextilePage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("all");

  const TABS = [
    { id: "all",         label: t("pages.textile.tabs.all"),     count: PRODUCTS.length },
    { id: "tshirt",      label: t("pages.textile.tabs.tshirt"),      count: PRODUCTS.filter(p => p.category === "tshirt").length },
    { id: "hoodie",      label: t("pages.textile.tabs.hoodie"),      count: PRODUCTS.filter(p => p.category === "hoodie").length },
    { id: "polo",        label: t("pages.textile.tabs.polo"),        count: PRODUCTS.filter(p => p.category === "polo").length },
    { id: "travail",     label: t("pages.textile.tabs.travail"),     count: PRODUCTS.filter(p => p.category === "travail").length },
    { id: "accessoires", label: t("pages.textile.tabs.accessoires"), count: PRODUCTS.filter(p => p.category === "accessoires").length },
  ];

  const filtered = activeTab === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeTab);

  const waGeneral = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    t("pages.textile.waMessage") || "Bonjour,\nJe souhaite personnaliser du textile.\nMerci de me contacter."
  )}`;

  return (
    <>
      <FloatingWhatsApp />

      {/* ✅ Espace pour la navbar - hauteur de la navbar */}
      <div className="pt-14 sm:pt-16">
        {/* Hero */}
        <div className="relative h-[340px] sm:h-[400px] lg:h-[450px] overflow-hidden">
          <img
            src="/images/textile/hero.jpg"
            alt="Textile personnalisé"
            className="absolute inset-0 w-full h-full object-cover"
            onError={e => {
              e.target.parentNode.style.background = "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)";
              e.target.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                <span className="w-10 sm:w-12 h-0.5 bg-red-500"></span>
                <span className="text-red-400 text-xs font-bold uppercase tracking-[0.3em]">{t("pages.textile.hero.badge")}</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight mb-2.5 sm:mb-3">
                {t("pages.textile.hero.title")}<br/>
                <span className="text-red-500">{t("pages.textile.hero.highlight")}</span>
              </h1>
              
              <p className="text-gray-300 text-sm lg:text-base max-w-lg mb-5 sm:mb-6 leading-relaxed">
                {t("pages.textile.hero.description")}
              </p>
              
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                <a href={waGeneral} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 sm:px-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105 text-sm">
                  <WaIcon /> {t("common.devis")}
                </a>
                <button
                  onClick={() => alert(t("common.reserveUnavailable"))}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold px-4 py-2.5 sm:px-5 rounded-xl transition-all duration-300 text-sm">
                  <ShoppingBag size={16}/> {t("common.reserve")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              {[
                { icon: Sparkles, value: t("pages.textile.stats.minOrder"), label: t("pages.textile.stats.minOrderLabel") },
                { icon: Clock, value: t("pages.textile.stats.delivery"), label: t("pages.textile.stats.deliveryLabel") },
                { icon: Award, value: t("pages.textile.stats.custom"), label: t("pages.textile.stats.customLabel") },
              ].map((s, i) => (
                <div key={i} className="py-4 sm:py-5 px-2 sm:px-6 text-center flex items-center justify-center gap-2.5 sm:gap-3">
                  <s.icon className="w-5 h-5 text-red-500 shrink-0" />
                  <div>
                    <p className="text-sm font-black text-gray-900">{s.value}</p>
                    <p className="text-xs text-gray-400">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs - sticky avec espace pour la navbar */}
        <div className="bg-white border-b border-gray-200 sticky top-14 sm:top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex overflow-x-auto gap-1 py-2.5 sm:py-3" style={{ scrollbarWidth: "none" }}>
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 px-4 py-2 sm:px-5 sm:py-2.5 text-sm font-bold rounded-xl transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-red-600 text-white shadow-lg shadow-red-200"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                  <span className={`ml-1.5 text-xs ${
                    activeTab === tab.id ? "text-red-200" : "text-gray-400"
                  }`}>
                    ({tab.count})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Catalogue */}
        <div className="bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <p className="text-sm text-gray-400">
                <span className="font-bold text-gray-900">{filtered.length}</span> produit{filtered.length > 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
              {filtered.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOrder={() => alert(t("common.reserveUnavailable"))}
                />
              ))}
            </div>

            {/* Section services */}
            <div className="mt-12 sm:mt-16 lg:mt-20">
              <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl overflow-hidden p-5 sm:p-6 lg:p-8 mb-5 sm:mb-6">
                <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl" />
                
                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 bg-red-600/20 rounded-xl flex items-center justify-center shrink-0">
                      <Upload className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-0.5">
                        {t("pages.textile.services.designTitle")}
                      </h3>
                      <p className="text-gray-400 text-xs">
                        {t("pages.textile.services.designDesc")}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <a href={waGeneral} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-lg text-xs">
                      <WaIcon /> WhatsApp
                    </a>
                    <button
                      onClick={() => alert(t("common.reserveUnavailable"))}
                      className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-xl transition-all duration-300 text-xs border border-white/20">
                      <ShoppingBag size={14}/> {t("common.reserve")}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                        {t("pages.textile.services.entrepriseTitle")}
                      </h3>
                      <p className="text-xs text-gray-500 mb-3">
                        {t("pages.textile.services.entrepriseDesc")}
                      </p>
                      <div className="flex gap-3">
                        <a href={waGeneral} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-bold text-gray-900 hover:text-red-600 transition-colors flex items-center gap-1">
                          WhatsApp <ArrowRight size={12} />
                        </a>
                        <button
                          onClick={() => alert(t("common.reserveUnavailable"))}
                          className="text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors flex items-center gap-1">
                          {t("common.reserve")}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                      <Truck className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                        {t("pages.textile.services.deliveryTitle")}
                      </h3>
                      <p className="text-xs text-gray-500 mb-2">
                        {t("pages.textile.services.deliveryDesc")}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès", "Agadir"].map((city, i) => (
                          <span key={i} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <MapPin size={9} className="text-red-500" /> {city}
                          </span>
                        ))}
                        <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                          + toutes les villes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 sm:mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-5 sm:mb-6 flex-wrap">
                  <span className="w-8 h-0.5 bg-red-500"></span>
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Processus</span>
                  <span className="text-xs font-bold text-gray-300">✦</span>
                  <span className="text-base font-bold text-gray-900">{t("pages.textile.services.processTitle")}</span>
                </div>
                
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {[
                    { icon: Package, title: t("pages.textile.services.steps.1"), desc: t("pages.textile.services.steps.1Desc") },
                    { icon: Send, title: t("pages.textile.services.steps.2"), desc: t("pages.textile.services.steps.2Desc") },
                    { icon: Sparkles, title: t("pages.textile.services.steps.3"), desc: t("pages.textile.services.steps.3Desc") },
                    { icon: Truck, title: t("pages.textile.services.steps.4"), desc: t("pages.textile.services.steps.4Desc") },
                  ].map((s, i) => (
                    <div key={i} className="group flex items-start gap-3">
                      <div className="w-8 h-8 bg-red-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-red-100 transition-colors">
                        <s.icon className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 mb-0.5">{s.title}</p>
                        <p className="text-xs text-gray-500">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-gray-100 flex flex-wrap gap-2.5 sm:gap-3">
                  <a href={waGeneral} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 sm:px-5 rounded-xl transition-all duration-300 hover:shadow-lg text-sm">
                    <WaIcon /> {t("common.orderNow")}
                  </a>
                  <button
                    onClick={() => alert(t("common.reserveUnavailable"))}
                    className="flex items-center gap-2 border-2 border-gray-200 hover:border-red-300 text-gray-700 hover:text-red-600 font-bold px-4 py-2.5 sm:px-5 rounded-xl transition-all duration-300 text-sm">
                    <ShoppingBag size={15}/> {t("common.reserve")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> {/* ✅ Fermeture du wrapper */}
    </>
  );
}