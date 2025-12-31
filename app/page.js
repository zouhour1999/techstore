import Link from "next/link";

export default function HomePage() {
  return (
    <section className="text-center">
      
      {/* Bannière */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 rounded-lg">
        <h2 className="text-4xl font-bold mb-4">
          Bienvenue sur TechStore
        </h2>
        <p className="mb-8 text-lg">
          L’univers High-Tech à portée de main
        </p>

        {/* Boutons */}
        <div className="flex justify-center gap-6">
          <Link
            href="/produits"
            className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-200 transition"
          >
            Produits
          </Link>

          <Link
            href="/inscription"
            className="bg-black text-white px-6 py-3 rounded font-semibold hover:bg-gray-800 transition"
          >
            S’inscrire
          </Link>
        </div>
      </div>

    </section>
  );
}
