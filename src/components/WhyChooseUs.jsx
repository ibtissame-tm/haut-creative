import {
  Zap,
  Palette,
  BadgeDollarSign,
  Handshake,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Zap,
    title: "Livraison rapide",
    description:
      "Nous respectons vos délais avec une production rapide et une livraison efficace.",
  },

  {
    icon: Palette,
    title: "Qualité d'impression",
    description:
      "Des couleurs fidèles, des finitions soignées et un rendu professionnel.",
  },

  {
    icon: BadgeDollarSign,
    title: "Prix compétitifs",
    description:
      "Des tarifs adaptés à tous les budgets sans compromis sur la qualité.",
  },

  {
    icon: Handshake,
    title: "Accompagnement personnalisé",
    description:
      "Nous vous conseillons à chaque étape pour garantir un résultat optimal.",
  },
];

// ─── Card ────────────────────────────────────────────────────────────────

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <div
      className="
        group
        relative
        bg-white
        rounded-2xl
        p-6
        border
        border-gray-100
        hover:border-red-200
        shadow-sm
        hover:shadow-2xl
        hover:shadow-red-500/10
        transition-all
        duration-300
        hover:-translate-y-2
        overflow-hidden
      "
    >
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
          group-hover:bg-red-600
          group-hover:text-white
          transition-all
          duration-300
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
        {feature.title}
      </h3>

      {/* Description */}
      <p
        className="
          text-gray-600
          leading-relaxed
          text-sm
        "
      >
        {feature.description}
      </p>
    </div>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────

export default function WhyChooseUs() {
  return (
    <section
      className="
        relative
        py-24
        bg-white
        overflow-hidden
      "
    >
      {/* Background glow */}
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
            text-center
            max-w-2xl
            mx-auto
            mb-14
          "
        >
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
            Pourquoi nous choisir
          </div>

          <h2
            className="
              text-4xl
              sm:text-5xl
              font-black
              text-black
              leading-tight
            "
          >
            Une qualité qui fait
            <span className="text-red-600">
              {" "}la différence
            </span>
          </h2>

          <p
            className="
              mt-5
              text-gray-600
              text-lg
              leading-relaxed
            "
          >
            Nous mettons notre expertise au service de vos projets
            pour vous garantir un résultat professionnel.
          </p>
        </div>

        {/* Features */}
        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-4
            gap-6
          "
        >
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={index}
              feature={feature}
            />
          ))}
        </div>
      </div>
    </section>
  );
}