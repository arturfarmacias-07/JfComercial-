import { Category, CategoryId, DispensingFilter, Product, SortOption } from '../types/pharmacy';

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface CatalogFilterParams {
  query: string;
  categoryId: CategoryId | 'all';
  dispensingFilter: DispensingFilter;
  sortBy: SortOption;
}

export function getPublishedProducts(products: Product[]): Product[] {
  return products.filter((p) => p.published);
}

export function filterAndSortProducts(
  products: Product[],
  params: CatalogFilterParams,
  categoryMap: Record<string, Category>
): Product[] {
  const normalizedQuery = normalizeSearchText(params.query);

  const filtered = getPublishedProducts(products).filter((product) => {
    if (params.categoryId !== 'all' && product.categoryId !== params.categoryId) {
      return false;
    }

    if (params.dispensingFilter === 'rx' && product.dispensing !== 'rx') {
      return false;
    }
    if (params.dispensingFilter === 'non-rx' && product.dispensing === 'rx') {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeSearchText(
      [
        product.name,
        product.activeIngredient ?? '',
        product.brand ?? '',
        product.presentation,
        product.dosage ?? '',
        categoryMap[product.categoryId]?.name ?? '',
      ].join(' ')
    );

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (params.sortBy === 'name-desc') {
      return b.name.localeCompare(a.name, 'pt-PT');
    }
    if (params.sortBy === 'category') {
      const catA = categoryMap[a.categoryId]?.name ?? '';
      const catB = categoryMap[b.categoryId]?.name ?? '';
      const catCmp = catA.localeCompare(catB, 'pt-PT');
      return catCmp !== 0 ? catCmp : a.name.localeCompare(b.name, 'pt-PT');
    }
    return a.name.localeCompare(b.name, 'pt-PT');
  });

  return sorted;
}

export function computeCategoryCounts(
  products: Product[],
  categories: Category[]
): Record<CategoryId, number> {
  const counts = Object.fromEntries(categories.map((c) => [c.id, 0])) as Record<CategoryId, number>;
  for (const product of getPublishedProducts(products)) {
    if (counts[product.categoryId] !== undefined) {
      counts[product.categoryId] += 1;
    }
  }
  return counts;
}
