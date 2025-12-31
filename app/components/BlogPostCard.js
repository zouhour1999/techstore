import Link from "next/link";

export default function BlogPostCard({ post }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={post.image}
        alt={post.titre}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{post.titre}</h3>
        <p className="text-gray-700 mb-4">{post.extrait}</p>
        <Link href={`/blog/${post.id}`}>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Lire plus
          </button>
        </Link>
      </div>
    </div>
  );
}
