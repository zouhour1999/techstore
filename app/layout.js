import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import NavBar from "./components/Navbar";
import Footer from "./components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "TechStore – High-Tech & Innovation",
  description:
    "Découvrez les meilleurs produits technologiques au meilleur prix.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${poppins.variable} antialiased m-0 p-0 flex flex-col min-h-screen`}
      >
        <Header />
        <NavBar />

        <main className="flex-1 container mx-auto p-4">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
