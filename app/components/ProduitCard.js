import Link from 'next/link';

export default function ProduitCard({ produit }) {
  return (
    <Link 
      href={`/produits/${produit.id}`}
      className="block border rounded-lg shadow hover:shadow-lg transition p-4 cursor-pointer"
    >
      <div className="flex justify-center">
        <img
          src={produit.image}
          alt={produit.nom}
          className="h-40 w-50 object-cover rounded mb-4"
        />
      </div>

      <h3 className="text-lg font-semibold mb-2">
        {produit.nom}
      </h3>

      <p className="text-sm text-gray-500 mb-1">
        Catégorie : {produit.categorie}
      </p>

      <p className="text-blue-600 font-bold">
        {produit.prix} DT
      </p>
    </Link>
  );
}