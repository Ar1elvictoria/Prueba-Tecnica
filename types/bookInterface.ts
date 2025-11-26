export interface Book {
  key: string; //Id unicos
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface BookSearchResponse {
  numFound: number;
  start: number;
  docs: Book[];
}

export interface SearchParams {
  query: string;
  author?: string;
  year?: string;
  page: number;
}
