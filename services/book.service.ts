import axios from "axios";
import { BookSearchResponse, SearchParams } from "@/types/bookInterface";

const API_URL = "https://openlibrary.org/search.json";

export const searchBooksService = async ({
  query,
  author,
  year,
  page,
}: SearchParams) => {
  const params = new URLSearchParams();

  // Lógica de construcción de query
  let q = query || "";
  if (author) q += ` author:${author}`;
  if (year) q += ` first_publish_year:${year}`;

  params.append("q", q.trim() || "*"); // '*' trae random si está vacío
  params.append("page", page.toString());
  params.append("limit", "10"); // Paginación de 10 en 10
  params.append("fields", "key,title,author_name,first_publish_year,cover_i"); // Solo campos necesarios

  const response = await axios.get<BookSearchResponse>(
    `${API_URL}?${params.toString()}`
  );
  return response.data;
};
