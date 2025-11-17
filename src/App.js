import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 flex flex-col items-center">
      <header className="w-full max-w-4xl text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">Rango Reservations</h1>
        <p className="text-lg">"I plan every trip like it was my own."</p>
      </header>

      <section className="w-full max-w-4xl grid md:grid-cols-3 gap-4 mb-12">
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Beach" className="rounded-2xl shadow-md w-full h-48 object-cover" />
        <img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" alt="China" className="rounded-2xl shadow-md w-full h-48 object-cover" />
        <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34" alt="Paris" className="rounded-2xl shadow-md w-full h-48 object-cover" />
      </section>

      <section className="w-full max-w-4xl grid md:grid-cols-2 gap-6 mb-12">
        <div className="p-6 bg-white rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-3">Book With Confidence</h2>
          <p>
            Personalized travel planning for flights, hotels, cruises, and more.
            Let Rango help you find the best deals and stress-free trips.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-3">Why Choose Us</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li>Friendly personalized service</li>
            <li>Expert deal-finding</li>
            <li>Custom travel planning</li>
          </ul>
        </div>
      </section>

      <section className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-6 mb-12">
        <h2 className="text-2xl font-semibold mb-4">Contact Rango</h2>
        <p className="mb-2">📞 623-205-2997</p>
        <p className="mb-2">✉️ rango@rangoreservations.com</p>
        <p>Facebook: Rango Reservations Travel Agency</p>
      </section>

      <footer className="mt-auto py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Rango Reservations. All rights reserved.
      </footer>
    </div>
  );
}
