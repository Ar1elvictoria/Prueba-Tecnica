"use client";

import { useBooks } from "@/hooks/useBook";

export default function BooksPage() {
  const { data, isLoading, filters, actions, page } = useBooks();

  const totalResults = data?.numFound || 0;
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Buscador de Libros (Open Library)
      </h1>

      {/*Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 bg-white p-4 rounded shadow-sm border">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Título / Tema
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => actions.setSearch(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            placeholder="Ej: The Lord of the Rings"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Autor
          </label>
          <input
            type="text"
            value={filters.author}
            onChange={(e) => actions.setAuthor(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            placeholder="Ej: Tolkien"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Año de Pub.
          </label>
          <input
            type="number"
            value={filters.year}
            onChange={(e) => actions.setYear(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            placeholder="Ej: 1954"
          />
        </div>
      </div>

      {/* Resultados */}
      {isLoading ? (
        <div className="text-center py-10">Buscando en la biblioteca...</div>
      ) : (
        <>
          <p className="mb-4 text-sm text-gray-500">
            Resultados encontrados: {totalResults}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data?.docs.map((book) => (
              <div
                key={book.key}
                className="border rounded-lg overflow-hidden hover:shadow-lg transition flex flex-col bg-white"
              >
                <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                  {book.cover_i ? (
                    <img
                      src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                      alt={book.title}
                      className="h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-400">Sin portada</span>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg leading-tight mb-2">
                    {book.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-1">
                    Autor: {book.author_name?.join(", ") || "Desconocido"}
                  </p>
                  <p className="text-xs text-gray-400 mt-auto">
                    Publicado: {book.first_publish_year || "N/A"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Paginación */}
          <div className="flex justify-center items-center mt-8 gap-4">
            <button
              onClick={() => actions.setPage(Math.max(page - 1, 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Anterior
            </button>
            <span>Página {page}</span>
            <button
              onClick={() => actions.setPage(page + 1)}
              disabled={page >= totalPages}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
}
