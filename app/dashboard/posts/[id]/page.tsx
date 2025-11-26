"use client";

import { useQuery } from "@tanstack/react-query";
import { getCommentsService } from "@/services/posts.service";
import { useParams, useRouter } from "next/navigation";

export default function PostDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  // Traemos los comentarios
  const { data: comments, isLoading } = useQuery({
    queryKey: ["comments", id],
    queryFn: () => getCommentsService(id as string),
  });

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <button
        onClick={() => router.back()}
        className="mb-4 text-gray-500 hover:text-black"
      >
        ← Volver
      </button>

      <h1 className="text-2xl font-bold mb-4">Comentarios del Post #{id}</h1>

      {isLoading ? (
        <p>Cargando comentarios...</p>
      ) : (
        <div className="space-y-4">
          {comments?.map((comment) => (
            <div key={comment.id} className="p-4 bg-gray-50 rounded border">
              <h4 className="font-bold text-sm">{comment.email}</h4>
              <p className="text-gray-700 mt-1">{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
