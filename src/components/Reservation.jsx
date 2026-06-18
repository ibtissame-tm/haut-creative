import React from "react";

export default function ReservationModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-white text-xl font-black">
              Réserver une commande
            </h2>

            <p className="text-orange-100 text-sm">
              Nous vous contactons sous 24h
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-white text-xl"
          >
            ×
          </button>
        </div>

        <form
          className="p-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Votre réservation a été envoyée !");
            onClose();
          }}
        >
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                Prénom *
              </label>

              <input
                required
                type="text"
                placeholder="Youssef"
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                Nom *
              </label>

              <input
                required
                type="text"
                placeholder="Alami"
                className="w-full px-4 py-3 rounded-xl border border-gray-200"
              />
            </div>

          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              Téléphone *
            </label>

            <input
              required
              type="tel"
              placeholder="+212 6XX XXX XXX"
              className="w-full px-4 py-3 rounded-xl border border-gray-200"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              Email (optionnel)
            </label>

            <input
              type="email"
              placeholder="vous@email.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              Service souhaité *
            </label>

            <select
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200"
            >
              <option value="">Choisir un service...</option>
              <option>Cartes de visite</option>
              <option>Flyers</option>
              <option>Brochures</option>
              <option>T-shirts</option>
              <option>Mugs</option>
              <option>Calendriers</option>
              <option>Grand format</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              Détails de la commande
            </label>

            <textarea
              rows={4}
              placeholder="Décrivez votre projet..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl"
          >
            Envoyer ma réservation
          </button>
        </form>

      </div>
    </div>
  );
}