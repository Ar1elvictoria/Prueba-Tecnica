"use client";

import { useState } from "react";
import Link from "next/link";
import { usePosts } from "@/hooks/usePosts";
import { useAuthStore } from "@/store/auth.store";
import { useFavoritesStore } from "@/store/favorites.store";

export default function PostsPage() {
  const { posts, isLoading } = usePosts();
  const { user } = useAuthStore(); // Para verificar si es admin
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const [title, setTitle] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
  };

  if (isLoading) return <div>Cargando posts...</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Posts de la Comunidad</h1>

      {/* solo ADMIN */}
      {user?.role === "admin" && (
        <form
          onSubmit={handleCreate}
          className="mb-8 p-4 bg-blue-50 rounded border border-blue-200"
        >
          <h3 className="font-bold mb-2">Crear Nuevo Post (Solo Admin)</h3>
          <div className="flex gap-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título del post..."
              className="flex-1 p-2 border rounded"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Publicar
            </button>
          </div>
        </form>
      )}

      {/* lista de Posts */}
      <div className="space-y-4">
        {posts?.map((post) => (
          <div
            key={post.id}
            className="p-4 bg-white border rounded shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-start">
              <Link
                href={`/dashboard/posts/${post.id}`}
                className="text-xl font-semibold text-blue-600 hover:underline"
              >
                {post.title}
              </Link>
              <button
                onClick={() => toggleFavorite(post.id)}
                className={`text-2xl ${
                  isFavorite(post.id) ? "text-yellow-500" : "text-gray-300"
                }`}
              >
                ★
              </button>
            </div>
            <p className="text-gray-600 mt-2">
              {post.body.substring(0, 100)}...
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
