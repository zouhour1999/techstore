'use client';

import { useParams } from 'next/navigation';
import { produits } from '../../data/produits';
import DetailsProduitCard from '../../components/DetailsProduitCard';
import Link from 'next/link';

export default function DetailsProduit() {
  const params = useParams();
  const id = params.id;

  // Trouver le produit correspondant à l'ID
  const produit = produits.find(p => p.id === parseInt(id));

  // Si le produit n'existe pas
  if (!produit) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Produit non trouvé
        </h1>
        <p className="text-gray-600 mb-6">
          Le produit que vous recherchez n'existe pas.
        </p>
        <Link 
          href="/produits"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
        >
          Retour aux produits
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto mb-6">
        <Link 
          href="/produits"
          className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
        >
          ← Retour aux produits
        </Link>
      </div>

      <DetailsProduitCard produit={produit} />
    </div>
  );
}