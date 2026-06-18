import {
  Printer,
  CreditCard,
  Package,
  Image,
  FileText,
  Megaphone,
  ArrowRight,
} from "lucide-react";

// ─── Services Data ────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: Printer,
    title: "Impression numérique",
    description:
      "Des impressions rapides et précises pour vos supports professionnels et commerciaux.",
  },

  {
    icon: CreditCard,
    title: "Cartes de visite",
    description:
      "Des cartes élégantes qui présentent votre identité avec professionnalisme.",
  },

  {
    icon: FileText,
    title: "Flyers & Brochures",
    description:
      "Des supports marketing personnalisés pour présenter vos produits et services.",
  },

  {
    icon: Package,
    title: "Packaging",
    description:
      "Des emballages créatifs qui valorisent votre marque et vos produits.",
  },

  {
    icon: Image,
    title: "Grand Format",
    description:
      "Affiches, bâches et impressions grand format pour vos événements.",
  },

  {
    icon: Megaphone,
    title: "Signalétique",
    description:
      "Des solutions visuelles pour vos espaces professionnels.",
  },
];

// ─── Service Card ─────────────────────────────────────────────────────────

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <div
      className="
        group
        relative
        bg-white
        border
        border-gray-100
        hover:border-red-200
        rounded-2xl
        p-6
        shadow-sm
        hover:shadow-2xl
        hover:shadow-red-500/10
        transition-all
        duration-300
        hover:-translate-y-2
        overflow-hidden
      "
    >
      {/* Glow background */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-red-50
          via-transparent
          to-transparent
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-300
        "
      />

      {/* Top accent */}
      <div
        className="
          absolute
          top-0
          left-0
          w-full
          h-1
          bg-gradient-to-r
          from-red-700
          via-red-500
          to-red-700
          scale-x-0
          group-hover:scale-x-100
          transition-transform
          duration-300
        "
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div
          className="
            w-14
            h-14
            rounded-xl
            bg-red-100
            text-red-600
            flex
            items-center
            justify-center
            mb-5
            transition-all
            duration-300
            group-hover:bg-red-600
            group-hover:text-white
            group-hover:shadow-lg
            group-hover:shadow-red-500/30
          "
        >
          <Icon size={28} />
        </div>

        {/* Title */}
        <h3
          className="
            text-xl
            font-black
            text-black
            mb-3
          "
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="
            text-gray-600
            text-sm
            leading-relaxed
            mb-6
          "
        >
          {service.description}
        </p>

        {/* Link */}
        <a
          href="/services"
          className="
            inline-flex
            items-center
            gap-2
            text-red-600
            font-bold
            text-sm
            hover:text-red-700
            transition-all
          "
        >
          Voir les détails

          <ArrowRight
            size={16}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />
        </a>
      </div>
    </div>
  );
}

// ─── Services Section ────────────────────────────────────────────────────

export default function ServicesSection() {
  return (
    <section
      className="
        relative
        py-24
        bg-gray-50
        overflow-hidden
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          top-0
          right-0
          w-96
          h-96
          bg-gradient-to-r
          from-red-100
          to-red-50
          rounded-full
          blur-3xl
          opacity-50
        "
      />

      <div
        className="
          relative
          z-10
          max-w-6xl
          mx-auto
          px-6
        "
      >
        {/* Header */}
        <div
          className="
            max-w-2xl
            mb-14
          "
        >
          {/* Badge */}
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
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            Nos services
          </div>

          {/* Title */}
          <h2
            className="
              text-4xl
              md:text-5xl
              font-black
              text-black
              leading-tight
            "
          >
            Solutions d'impression
            <span className="text-red-600"> professionnelles</span>
          </h2>

          {/* Description */}
          <p
            className="
              mt-5
              text-gray-600
              text-lg
              leading-relaxed
            "
          >
            Découvrez nos services principaux. De l'impression numérique aux
            supports marketing, nous créons des produits qui renforcent votre
            image de marque et valorisent votre communication.
          </p>
        </div>

        {/* Cards */}
        <div
          className="
            grid
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}