"use client";

export default function BoutonAcheter() {
  const handleAcheter = () => {
    alert("Commande confirmée");
  };

  return (
    <div className="text-center mt-4">
      <button
        onClick={handleAcheter}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
      >
        Acheter
      </button>
    </div>
  );
}
