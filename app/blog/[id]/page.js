"use client";
import { useParams, useRouter } from "next/navigation";
import { blogPosts } from "../../data/blogPosts";

export default function BlogPostPage() {
  const { id } = useParams(); // récupère l'id de l'URL
  const router = useRouter();

  // Cherche l'article correspondant à l'id
  const post = blogPosts.find((p) => p.id === parseInt(id));

  // Si aucun article trouvé
  if (!post) {
    return <p className="text-center mt-10">Article introuvable</p>;
  }

  return (
    <section className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{post.titre}</h1>
      <p className="text-gray-500 mb-4">{post.date}</p>
      <img
        src={post.image}
        alt={post.titre}
        className="w-full h-64 object-cover mb-6 rounded"
      />
      <p className="text-gray-800 mb-6 whitespace-pre-line">{post.contenu}</p>
      
      <button
        onClick={() => router.push("/blog")}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Retour au blog
      </button>
    </section>
  );
}
