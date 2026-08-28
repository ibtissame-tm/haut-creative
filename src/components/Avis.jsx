import { useTranslation } from "react-i18next";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    key: "ahmed",
    name: "Ahmed B.",
    company: "Restaurant",
    reviewKey: "review1",
  },
  {
    key: "sara",
    name: "Sara K.",
    company: "Boutique de vêtements",
    reviewKey: "review2",
  },
  {
    key: "youssef",
    name: "Youssef M.",
    company: "Entreprise",
    reviewKey: "review3",
  },
];

function TestimonialCard({ testimonial }) {
  const { t } = useTranslation();
  
  return (
    <div
      className="
        group
        bg-white
        rounded-3xl
        p-6
        sm:p-8
        border
        border-gray-100
        hover:border-red-200
        shadow-sm
        hover:shadow-2xl
        hover:shadow-red-500/10
        transition-all
        duration-300
        hover:-translate-y-2
      "
    >
      {/* Stars */}

      <div className="flex gap-1 mb-4 sm:mb-5">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={18}
            className="fill-red-600 text-red-600"
          />
        ))}
      </div>

      {/* Review */}

      <p className="text-gray-600 leading-relaxed mb-6 italic text-sm sm:text-base">
        "{t(`testimonials.reviews.${testimonial.reviewKey}`)}"
      </p>

      {/* Client */}

      <div className="flex items-center gap-4">
        <div
          className="
            w-12
            h-12
            rounded-full
            bg-red-600
            text-white
            flex
            items-center
            justify-center
            font-bold
            shadow-lg
            shadow-red-600/20
            shrink-0
          "
        >
          {testimonial.name.charAt(0)}
        </div>

        <div>
          <h4 className="font-bold text-black">
            {testimonial.name}
          </h4>

          <p className="text-sm text-gray-500">
            {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AvisClients() {
  const { t } = useTranslation();

  return (
    <section
      className="
        py-14
        sm:py-20
        lg:py-24
        bg-gray-50
        relative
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
            {t("testimonials.badge")}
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
            {t("testimonials.title.part1")}
            <span className="text-red-600">
              {" "}{t("testimonials.title.part2")}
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
            {t("testimonials.description")}
          </p>
        </div>

        {/* Cards */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}