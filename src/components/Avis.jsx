import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Ahmed B.",
    company: "Restaurant",
    review:
      "Service rapide et impression de très bonne qualité. Les flyers ont dépassé mes attentes.",
  },
  {
    name: "Sara K.",
    company: "Boutique de vêtements",
    review:
      "Les cartes de visite sont magnifiques. Équipe professionnelle et à l'écoute.",
  },
  {
    name: "Youssef M.",
    company: "Entreprise",
    review:
      "Excellent rapport qualité-prix. Livraison dans les délais et résultat parfait.",
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <div
      className="
        group
        bg-white
        rounded-3xl
        p-8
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

      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            size={18}
            className="fill-red-600 text-red-600"
          />
        ))}
      </div>

      {/* Review */}

      <p className="text-gray-600 leading-relaxed mb-6 italic">
        "{testimonial.review}"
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
  return (
    <section
      className="
        py-24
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

        <div className="text-center max-w-2xl mx-auto mb-14">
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
            Avis clients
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
            Ils nous font
            <span className="text-red-600">
              {" "}confiance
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
            Découvrez ce que nos clients pensent de nos
            services d'impression et de personnalisation.
          </p>
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
            />
          ))}
        </div>

        {/* Stats */}

        <div
          className="
            mt-14
            bg-white
            rounded-3xl
            p-8
            shadow-lg
            border
            border-gray-100
          "
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-black text-red-600">
                500+
              </h3>

              <p className="text-gray-600 mt-2">
                Clients satisfaits
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-red-600">
                1000+
              </h3>

              <p className="text-gray-600 mt-2">
                Projets réalisés
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-red-600">
                5★
              </h3>

              <p className="text-gray-600 mt-2">
                Satisfaction client
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}