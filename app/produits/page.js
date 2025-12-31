"use client"; // nécessaire pour useState côté client
import { useState } from "react";
import ProduitList from "../components/ProduitList";
import { produits } from "../data/produits"; // Assure-toi que tes produits sont ici

export default function ProduitsPage() {
  const [search, setSearch] = useState("");

  // Filtrer les produits en fonction de la recherche
  const produitsFiltres = produits.filter((produit) =>
    produit.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Nos Produits</h2>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 mb-6 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Liste des produits filtrés */}
      <ProduitList produits={produitsFiltres} />
    </section>
  );
}
