import ProduitCard from "./ProduitCard";

export default function ProduitList({ produits }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {produits.length > 0 ? (
        produits.map((produit) => (
          <ProduitCard key={produit.id} produit={produit} />
        ))
      ) : (
        <p className="text-center col-span-full">Aucun produit trouvé</p>
      )}
    </div>
  );
}
