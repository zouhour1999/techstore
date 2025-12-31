import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto text-center space-y-3">
        
        <p>TechStore © 2025</p>

        <Link
          href="/contact"
          className="text-blue-400 hover:text-blue-500 transition"
        >
          Contactez-nous
        </Link>

        <div className="flex justify-center gap-4">
          <a href="#" className="hover:text-blue-400">Facebook</a>
          <a href="#" className="hover:text-blue-400">Instagram</a>
          <a href="#" className="hover:text-blue-400">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
