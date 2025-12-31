import Link from "next/link";

export default function NavBar() {
  const menuItems = ["Accueil", "Produits", "Inscription", "Contact", "Blog"];

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        
        {/* Logo */}
        <div className="text-xl font-bold text-blue-600">
          ⚡ TechStore
        </div>

        {/* Menu */}
        <ul className="flex gap-6">
          {menuItems.map((item) => {
            // Cas spécial pour Accueil
            const href = item === "Accueil" ? "/" : `/${item.toLowerCase()}`;
            return (
              <li key={item}>
                <Link
                  href={href}
                  className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bouton Inscription */}
        <Link
          href="/inscription"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Inscription
        </Link>
      </div>
    </nav>
  );
}
