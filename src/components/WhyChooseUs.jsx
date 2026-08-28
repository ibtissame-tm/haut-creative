import { useTranslation } from "react-i18next";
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
    key: "fastDelivery",
  },
  {
    icon: Palette,
    key: "printQuality",
  },
  {
    icon: BadgeDollarSign,
    key: "competitivePrices",
  },
  {
    icon: Handshake,
    key: "personalizedSupport",
  },
];

// ─── Card ────────────────────────────────────────────────────────────────

function FeatureCard({ feature }) {
  const { t } = useTranslation();
  const Icon = feature.icon;

  return (
    <div
      className="
        group
        relative
        bg-white
        rounded-2xl
        p-5
        sm:p-6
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
          w-12
          h-12
          sm:w-14
          sm:h-14
          rounded-xl
          bg-red-100
          text-red-600
          flex
          items-center
          justify-center
          mb-4
          sm:mb-5
          group-hover:bg-red-600
          group-hover:text-white
          transition-all
          duration-300
        "
      >
        <Icon size={26} className="sm:hidden" />
        <Icon size={28} className="hidden sm:block" />
      </div>

      {/* Title */}
      <h3
        className="
          text-lg
          sm:text-xl
          font-black
          text-black
          mb-2.5
          sm:mb-3
        "
      >
        {t(`whyChooseUs.features.${feature.key}.title`)}
      </h3>

      {/* Description */}
      <p
        className="
          text-gray-600
          leading-relaxed
          text-sm
        "
      >
        {t(`whyChooseUs.features.${feature.key}.description`)}
      </p>
    </div>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────

export default function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section
      className="
        relative
        py-14
        sm:py-20
        lg:py-24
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
            mb-10
            sm:mb-14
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
            {t("whyChooseUs.badge")}
          </div>

          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-black
              text-black
              leading-tight
            "
          >
            {t("whyChooseUs.title.part1")}
            <span className="text-red-600">
              {" "}{t("whyChooseUs.title.part2")}
            </span>
          </h2>

          <p
            className="
              mt-4
              sm:mt-5
              text-gray-600
              text-base
              sm:text-lg
              leading-relaxed
            "
          >
            {t("whyChooseUs.description")}
          </p>
        </div>

        {/* Features */}
        <div
          className="
            grid
            sm:grid-cols-2
            lg:grid-cols-4
            gap-5
            sm:gap-6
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