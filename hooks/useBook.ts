import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { searchBooksService } from "@/services/book.service";

export const useBooks = () => {
  // Estados de los filtros
  const [search, setSearch] = useState("Javascript"); // Búsqueda por defecto
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [debouncedAuthor, setDebouncedAuthor] = useState(author);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setDebouncedAuthor(author);
      setPage(1); // Resetear a página 1 si cambian los filtros
    }, 500);

    return () => clearTimeout(timer);
  }, [search, author, year]); // Si cambia el año también reseteamos

  const query = useQuery({
    queryKey: ["books", debouncedSearch, debouncedAuthor, year, page],
    queryFn: () =>
      searchBooksService({
        query: debouncedSearch,
        author: debouncedAuthor,
        year,
        page,
      }),
    enabled: !!debouncedSearch || !!debouncedAuthor, // Solo buscar si hay texto
    placeholderData: (prev) => prev, // Mantener datos previos mientras carga
  });

  return {
    ...query,
    filters: { search, author, year },
    actions: { setSearch, setAuthor, setYear, setPage },
    page,
  };
};
