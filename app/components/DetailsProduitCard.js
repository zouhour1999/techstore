export default function DetailsProduitCard({ produit }) {
  const handleAcheter = () => {
    alert("Commande confirmée");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/2 p-8 flex items-center justify-center bg-gray-50">
          <img
            src={produit.image}
            alt={produit.nom}
            className="max-h-96 w-full object-contain rounded"
          />
        </div>

        <div className="md:w-1/2 p-8">
          <div className="mb-4">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
              {produit.categorie}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {produit.nom}
          </h1>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {produit.description || "Description détaillée du produit non disponible."}
          </p>

          <div className="mb-6">
            <p className="text-4xl font-bold text-blue-600">
              {produit.prix} DT
            </p>
          </div>

          {produit.stock !== undefined && (
            <div className="mb-6">
              <p className="text-sm text-gray-500">
                Stock disponible : 
                <span className={`ml-2 font-semibold ${produit.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {produit.stock > 0 ? `${produit.stock} unités` : 'Rupture de stock'}
                </span>
              </p>
            </div>
          )}

          <button
            onClick={handleAcheter}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            Acheter
          </button>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold mb-3 text-gray-900">
              Informations produit
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <span className="font-medium">Référence :</span> #{produit.id}
              </li>
              <li>
                <span className="font-medium">Catégorie :</span> {produit.categorie}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}