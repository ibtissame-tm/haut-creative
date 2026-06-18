import { useState } from "react";
import { MessageCircle, ClipboardList } from "lucide-react";
import ReservationModal from "./Reservation";

export default function HowToOrder() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="py-24 bg-white relative overflow-hidden">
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
              Comment commander ?
            </div>

            <h2 className="text-4xl sm:text-5xl font-black text-black leading-tight">
              Deux façons simples de
              <span className="text-red-600">
                {" "}commander
              </span>
            </h2>

            <p className="mt-5 text-gray-600 text-lg">
              Choisissez la méthode qui vous convient le mieux.
            </p>
          </div>

          {/* Cards */}

          <div className="grid md:grid-cols-2 gap-8">
            {/* WhatsApp */}

            <div
              className="
                group
                bg-white
                border
                border-gray-100
                hover:border-green-200
                rounded-3xl
                p-8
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
                  w-16
                  h-16
                  rounded-2xl
                  bg-green-100
                  text-green-600
                  flex
                  items-center
                  justify-center
                  mb-6
                  group-hover:bg-green-600
                  group-hover:text-white
                  transition-all
                  duration-300
                "
              >
                <MessageCircle size={32} />
              </div>

              <span className="text-red-600 font-bold text-sm uppercase">
                Méthode 01
              </span>

              <h3 className="text-2xl font-black mt-2 mb-4">
                Commander sur WhatsApp
              </h3>

              <p className="text-gray-600 mb-6">
                Envoyez-nous directement votre demande,
                vos fichiers et les détails de votre projet.
              </p>

              <ul className="space-y-2 mb-8 text-gray-700">
                <li>✓ Réponse rapide</li>
                <li>✓ Envoi des fichiers</li>
                <li>✓ Discussion directe</li>
              </ul>

              <a
                href="https://wa.me/212600000000"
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
                  rounded-full
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Commander maintenant
              </a>
            </div>

            {/* Réservation */}

            <div
              className="
                group
                bg-white
                border
                border-gray-100
                hover:border-red-200
                rounded-3xl
                p-8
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
                  w-16
                  h-16
                  rounded-2xl
                  bg-red-100
                  text-red-600
                  flex
                  items-center
                  justify-center
                  mb-6
                  group-hover:bg-red-600
                  group-hover:text-white
                  transition-all
                  duration-300
                "
              >
                <ClipboardList size={32} />
              </div>

              <span className="text-red-600 font-bold text-sm uppercase">
                Méthode 02
              </span>

              <h3 className="text-2xl font-black mt-2 mb-4">
                Réserver une commande
              </h3>

              <p className="text-gray-600 mb-6">
                Remplissez le formulaire et notre équipe
                vous contactera pour confirmer votre projet.
              </p>

              <ul className="space-y-2 mb-8 text-gray-700">
                <li>✓ Décrivez votre projet</li>
                <li>✓ Laissez vos coordonnées</li>
                <li>✓ Attendez notre appel</li>
              </ul>

              <button
                onClick={() => setShowModal(true)}
                className="
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  font-bold
                  px-6
                  py-3
                  rounded-full
                  transition-all
                  duration-300
                  hover:scale-105
                  shadow-lg
                  shadow-red-600/20
                "
              >
                Réserver maintenant
              </button>
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <ReservationModal
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}