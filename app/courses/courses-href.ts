export interface CoursesQuery {
  search?: string;
  category?: string;
  page?: number;
}

/** URL of the course list for a search, category and page. */
export function coursesHref({ search, category, page }: CoursesQuery) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/courses?${query}` : "/courses";
}
