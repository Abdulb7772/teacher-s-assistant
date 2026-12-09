import type { Pagination } from "@/types";

interface PaginatedResult<T> {
  data: T[];
  pagination: Pagination;
}

export const fetchAllPages = async <T>(
  fetchPage: (page: number) => Promise<PaginatedResult<T>>
): Promise<T[]> => {
  const firstPage = await fetchPage(1);
  const results = [firstPage];

  for (let page = 2; page <= firstPage.pagination.pages; page += 1) {
    results.push(await fetchPage(page));
  }

  return results.flatMap((result) => result.data);
};
