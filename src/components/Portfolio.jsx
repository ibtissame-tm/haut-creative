import { ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    title: "T-shirts imprimés",
    image: "/portfolio/tshirt.jpg",
  },
  {
    title: "Mugs personnalisés",
    image: "/portfolio/mug.jpg",
  },
  {
    title: "Flyers publicitaires",
    image: "/portfolio/flyer.jpg",
  },
  {
    title: "Cartes de visite",
    image: "/portfolio/card.jpg",
  },
  {
    title: "Calendriers personnalisés",
    image: "/portfolio/calendar.jpg",
  },
  {
    title: "Affiches grand format",
    image: "/portfolio/poster.jpg",
  },
];

function PortfolioCard({ project }) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        h-72
        cursor-pointer
        shadow-md
        hover:shadow-2xl
        hover:shadow-red-500/20
        transition-all
        duration-300
      "
    >
      <img
        src={project.image}
        alt={project.title}
        className="
          w-full
          h-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
        "
      />

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/90
          via-black/30
          to-transparent
        "
      />

      <div
        className="
          absolute
          inset-0
          bg-red-600/20
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-300
        "
      />

      <div className="absolute bottom-0 left-0 p-6">
        <h3
          className="
            text-white
            text-2xl
            font-black
            mb-2
            transition-colors
            duration-300
            group-hover:text-red-300
          "
        >
          {project.title}
        </h3>

        <p className="text-gray-300 text-sm">
          Projet réalisé avec soin et qualité professionnelle.
        </p>
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  return (
    <section
      className="
        relative
        py-24
        bg-gray-50
        overflow-hidden
      "
    >
      <div
        className="
          absolute
          top-0
          left-0
          w-80
          h-80
          bg-red-100
          rounded-full
          blur-3xl
          opacity-40
        "
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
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
            Nos réalisations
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
            Découvrez nos{" "}
            <span className="text-red-600">
              créations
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
            T-shirts, mugs, flyers, cartes de visite,
            calendriers et bien plus encore.
            Chaque projet est réalisé avec attention
            pour offrir un résultat professionnel.
          </p>
        </div>

        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
        >
          {PROJECTS.map((project, index) => (
            <PortfolioCard
              key={index}
              project={project}
            />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <a
            href="/portfolio"
            className="
              inline-flex
              items-center
              gap-2
              bg-red-600
              hover:bg-red-700
              text-white
              font-bold
              px-7
              py-3.5
              rounded-full
              shadow-lg
              shadow-red-600/30
              transition-all
              duration-200
              hover:scale-105
            "
          >
            Voir toutes les réalisations
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}