import { ArrowLeft, ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CatalogRegimeTab,
  computeSpecialtyGroupCounts,
  getGroupSubcategoryStats,
  productMatchesRegimeTab,
  productMatchesSpecialtyGroup,
  productMatchesSubcategory,
  SPECIALTY_GROUPS_17,
  SpecialtyGroupId,
} from '../data/catalogGroups16';
import {
  buildWhatsAppUrl,
  PRESCRIPTION_WHATSAPP_MESSAGE,
  SITE_CONFIG,
} from '../data/siteConfig';
import { Category, Product, SortOption } from '../types/pharmacy';
import { normalizeSearchText } from '../utils/catalog';
import { PageId } from './Header';
import { ProductCard } from './ProductCard';
import { SpecialtyGroupIcon } from './SpecialtyIcons';

interface ProductsPageProps {
  products: Product[];
  categoryMap: Record<string, Category>;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedGroupId: SpecialtyGroupId | null;
  onSelectGroup: (groupId: SpecialtyGroupId | null) => void;
  activeTab: CatalogRegimeTab;
  onTabChange: (tab: CatalogRegimeTab) => void;
  showAllGrid: boolean;
  onSetShowAllGrid: (show: boolean) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onNavigatePage: (page: PageId) => void;
  onSelectProduct: (product: Product) => void;
}

const REGIME_TABS: Array<{ id: CatalogRegimeTab; label: string }> = [
  { id: 'all', label: 'Todas as Categorias (17)' },
  { id: 'rx', label: 'Medicamentos Receita' },
  { id: 'otc', label: 'Venda Livre' },
  { id: 'supplements', label: 'Suplementos' },
  { id: 'infantil', label: 'Cuidados Infantis' },
];

export function ProductsPage({
  products,
  categoryMap,
  searchQuery,
  onSearchChange,
  selectedGroupId,
  onSelectGroup,
  activeTab,
  onTabChange,
  showAllGrid,
  onSetShowAllGrid,
  sortBy,
  onSortChange,
  onNavigatePage,
  onSelectProduct,
}: ProductsPageProps) {
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(
    null
  );

  useEffect(() => {
    setSelectedSubcategoryId(null);
  }, [selectedGroupId, activeTab, showAllGrid]);

  const groupCounts = useMemo(
    () => computeSpecialtyGroupCounts(products),
    [products]
  );

  const selectedGroup = selectedGroupId
    ? SPECIALTY_GROUPS_17.find((g) => g.id === selectedGroupId) ?? null
    : null;

  const subcategories = useMemo(() => {
    if (!selectedGroupId) return [];
    return getGroupSubcategoryStats(products, selectedGroupId);
  }, [products, selectedGroupId]);

  const isShowingProductList =
    selectedGroupId !== null ||
    activeTab !== 'all' ||
    searchQuery.trim().length > 0 ||
    showAllGrid;

  const filteredProducts = useMemo(() => {
    const queryNorm = normalizeSearchText(searchQuery);

    const list = products.filter((product) => {
      if (!product.published) return false;
      if (selectedGroupId) {
        if (selectedSubcategoryId) {
          if (
            !productMatchesSubcategory(
              product,
              selectedGroupId,
              selectedSubcategoryId
            )
          ) {
            return false;
          }
        } else if (!productMatchesSpecialtyGroup(product, selectedGroupId)) {
          return false;
        }
      }
      if (!productMatchesRegimeTab(product, activeTab)) {
        return false;
      }
      if (!queryNorm) return true;

      const haystack = normalizeSearchText(
        [
          product.name,
          product.activeIngredient ?? '',
          product.brand ?? '',
          product.presentation,
          product.description,
          categoryMap[product.categoryId]?.name ?? '',
        ].join(' ')
      );
      return haystack.includes(queryNorm);
    });

    const sorted = [...list];
    sorted.sort((a, b) =>
      sortBy === 'name-desc'
        ? b.name.localeCompare(a.name, 'pt-PT')
        : a.name.localeCompare(b.name, 'pt-PT')
    );
    return sorted;
  }, [
    products,
    categoryMap,
    selectedGroupId,
    selectedSubcategoryId,
    activeTab,
    searchQuery,
    sortBy,
  ]);

  const prescriptionWhatsAppUrl =
    buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, PRESCRIPTION_WHATSAPP_MESSAGE) ??
    '#';

  const groupWhatsAppUrl = selectedGroup
    ? buildWhatsAppUrl(
        SITE_CONFIG.whatsappNumber,
        `Olá JfComercial! Gostaria de consultar disponibilidade de produtos na categoria ${selectedGroup.title}.`
      ) ?? prescriptionWhatsAppUrl
    : prescriptionWhatsAppUrl;

  const handleBackTo17 = () => {
    setSelectedSubcategoryId(null);
    onSelectGroup(null);
    onTabChange('all');
    onSearchChange('');
    onSetShowAllGrid(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim() && !selectedGroupId && activeTab === 'all') {
      onSetShowAllGrid(true);
    }
  };

  const activeTabLabel =
    REGIME_TABS.find((t) => t.id === activeTab)?.label ?? 'Catálogo';

  const activeSubcategory = selectedSubcategoryId
    ? subcategories.find((sub) => sub.id === selectedSubcategoryId) ?? null
    : null;

  return (
    <div data-testid="page-produtos">
      <div className="mx-auto max-w-[1180px] px-4 pt-8 pb-14 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-[#5A6D67]">
          <button
            type="button"
            onClick={() => onNavigatePage('inicio')}
            className="transition-colors hover:text-[#125449] cursor-pointer"
          >
            Início
          </button>
          <ChevronRight size={13} aria-hidden="true" />
          {selectedGroup ? (
            <>
              <button
                type="button"
                onClick={handleBackTo17}
                className="transition-colors hover:text-[#125449] cursor-pointer"
              >
                Produtos
              </button>
              <ChevronRight size={13} aria-hidden="true" />
              <span className="font-medium text-[#162C27]">
                {selectedGroup.title}
              </span>
            </>
          ) : (
            <span className="font-medium text-[#162C27]">Produtos</span>
          )}
        </nav>

        {/* Título e Subtítulo */}
        <div className="mt-4">
          <h1 className="font-display text-[30px] font-extrabold tracking-[-0.02em] text-[#104B42] sm:text-[36px]">
            Catálogo de Produtos
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#4C605A]">
            Encontre medicamentos, suplementos e artigos de saúde organizados por
            especialidade e subcategoria.
          </p>
        </div>

        {/* Barra de Pesquisa */}
        <form
          onSubmit={handleSearchSubmit}
          className="mt-7 flex flex-col gap-3 rounded-xl border border-[#E3EBE6] bg-white p-3.5 shadow-[0_2px_10px_rgba(18,84,73,0.04)] sm:flex-row sm:items-center"
        >
          <div className="relative flex flex-1 items-center rounded-lg border border-[#DCE5E0] bg-white px-3.5 focus-within:border-[#125449]">
            <Search size={17} aria-hidden="true" className="shrink-0 text-[#73847E]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              data-testid="catalog-search-input"
              aria-label="Pesquisar medicamentos ou artigos"
              placeholder="Pesquisar por nome do medicamento, princípio ativo ou sintoma..."
              className="h-[42px] w-full bg-transparent pl-2.5 pr-8 text-[13.5px] text-[#162C27] placeholder:text-[#7D8E88] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpar pesquisa"
                className="absolute right-2.5 rounded p-1 text-[#6A7B75] hover:text-[#125449] cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="submit"
            data-testid="catalog-search-submit"
            className="inline-flex h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#125449] px-7 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0D4239] cursor-pointer"
          >
            Pesquisar
          </button>
        </form>

        {/* Pills de Filtro */}
        <div
          role="tablist"
          aria-label="Filtrar catálogo por tipo"
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {REGIME_TABS.map((tab) => {
              const isSelected =
                tab.id === 'all'
                  ? activeTab === 'all' && !selectedGroupId && !showAllGrid
                  : activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`filter-tab-${tab.id}`}
                  onClick={() => {
                    if (tab.id === 'all') {
                      handleBackTo17();
                    } else {
                      setSelectedSubcategoryId(null);
                      onSelectGroup(null);
                      onSetShowAllGrid(false);
                      onTabChange(tab.id);
                    }
                  }}
                  className={`h-[36px] rounded-full border px-4 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#125449] bg-[#E3EEE9] text-[#104B42]'
                      : 'border-[#DCE5E0] bg-white text-[#2F433D] hover:border-[#125449]/50 hover:text-[#125449]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {!isShowingProductList && (
            <button
              type="button"
              onClick={() => onSetShowAllGrid(true)}
              data-testid="view-all-264-btn"
              className="text-[12.5px] font-semibold text-[#125449] hover:text-[#E06C4E] cursor-pointer"
            >
              Ver todos os {products.length} produtos →
            </button>
          )}
        </div>

        {/* Vista Padrão: Grelha numerada das 17 Categorias Principais (01–17) */}
        {!isShowingProductList ? (
          <div
            data-testid="specialty-grid-17"
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SPECIALTY_GROUPS_17.map((group) => {
              const productCount = groupCounts[group.id] ?? 0;
              const subcatCount = group.subcategories.length;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => onSelectGroup(group.id)}
                  data-testid={`specialty-card-${group.numberLabel}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#E3EBE6] bg-white p-5 text-left shadow-[0_2px_10px_rgba(18,84,73,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#125449]/45 hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <SpecialtyGroupIcon id={group.id} />
                      <span className="rounded-full bg-[#EEF3F0] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4A5F59]">
                        {group.numberLabel}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-[16px] font-bold text-[#162C27] group-hover:text-[#125449]">
                      {group.title}
                    </h2>

                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5A6D67]">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 pt-2 text-[11.5px]">
                    <span className="whitespace-nowrap text-[#6B7E78]">
                      {subcatCount > 0
                        ? `${subcatCount} subcat. · ${productCount} produtos`
                        : '0 produtos · Sob consulta'}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-bold text-[#125449] group-hover:text-[#E06C4E] whitespace-nowrap">
                      {productCount > 0 ? 'Explorar' : 'Consultar'}
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* Lista de Produtos Reais Filtrados */
          <div data-testid="catalog-products-results" className="mt-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE5E0] bg-white px-4 py-3 shadow-xs">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleBackTo17}
                  data-testid="back-to-17-categories"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-[#F6FAF8] px-3 py-1.5 text-[12.5px] font-semibold text-[#125449] transition-colors hover:border-[#125449] cursor-pointer"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Todas as 17 Especialidades</span>
                </button>

                <div className="text-[13.5px] text-[#354943]">
                  {selectedGroup ? (
                    <span>
                      <strong className="text-[#162C27]">
                        {selectedGroup.numberLabel} · {selectedGroup.title}
                      </strong>
                      {activeSubcategory ? (
                        <span className="text-[#4C605A]">
                          {' '}
                          › {activeSubcategory.title}
                        </span>
                      ) : null}
                      {' — '}
                    </span>
                  ) : activeTab !== 'all' ? (
                    <span>
                      <strong className="text-[#162C27]">{activeTabLabel}</strong>
                      {' — '}
                    </span>
                  ) : null}
                  <span className="font-mono text-[12.5px] font-semibold text-[#125449]">
                    {filteredProducts.length}{' '}
                    {filteredProducts.length === 1 ? 'produto' : 'produtos'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="catalog-sort"
                  className="text-[12px] font-medium text-[#5A6D67]"
                >
                  Ordenar:
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="h-[34px] rounded-lg border border-[#DCE5E0] bg-white px-2.5 text-[12.5px] font-medium text-[#162C27] focus:outline-none"
                >
                  <option value="name-asc">Nome (A–Z)</option>
                  <option value="name-desc">Nome (Z–A)</option>
                </select>
              </div>
            </div>

            {/* Subcategorias Reais da Especialidade Selecionada (Categoria > Subcategoria > Produto) */}
            {selectedGroup && subcategories.length > 0 && (
              <div
                role="tablist"
                aria-label={`Subcategorias de ${selectedGroup.title}`}
                data-testid="subcategory-pills"
                className="mb-5 flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedSubcategoryId === null}
                  data-testid="subcategory-pill-all"
                  onClick={() => setSelectedSubcategoryId(null)}
                  className={`h-[32px] rounded-full border px-3.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                    selectedSubcategoryId === null
                      ? 'border-[#125449] bg-[#125449] text-white'
                      : 'border-[#DCE5E0] bg-white text-[#2F433D] hover:border-[#125449]/60'
                  }`}
                >
                  Todas ({groupCounts[selectedGroup.id] ?? 0})
                </button>
                {subcategories.map((sub) => {
                  const isActiveSub = selectedSubcategoryId === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveSub}
                      data-testid={`subcategory-pill-${sub.id}`}
                      onClick={() => setSelectedSubcategoryId(sub.id)}
                      className={`h-[32px] rounded-full border px-3.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                        isActiveSub
                          ? 'border-[#125449] bg-[#125449] text-white'
                          : 'border-[#DCE5E0] bg-white text-[#2F433D] hover:border-[#125449]/60'
                      }`}
                    >
                      {sub.title} ({sub.count})
                    </button>
                  );
                })}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-[#E3EBE6] bg-white p-10 text-center shadow-xs">
                <h2 className="font-display text-[17px] font-bold text-[#162C27]">
                  {searchQuery.trim()
                    ? `Nenhum medicamento encontrado para "${searchQuery.trim()}"`
                    : selectedGroup
                      ? `Sem artigos publicados em ${selectedGroup.title} de momento`
                      : 'Nenhum artigo corresponde aos filtros selecionados'}
                </h2>
                <p className="mx-auto mt-1.5 max-w-lg text-[13.5px] text-[#5A6D67]">
                  {searchQuery.trim()
                    ? 'Tente outro nome comercial, princípio ativo ou envie a sua receita diretamente pelo WhatsApp para atendimento 24h.'
                    : 'A nossa equipa farmacêutica em Luanda confirma a disponibilidade em loja física e presta aconselhamento 24 horas pelo WhatsApp.'}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={groupWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="empty-state-whatsapp"
                    className="inline-flex h-[40px] items-center justify-center rounded-lg bg-[#125449] px-5 text-[13px] font-semibold text-white hover:bg-[#0D4239]"
                  >
                    Consultar disponibilidade no WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleBackTo17}
                    className="inline-flex h-[40px] items-center justify-center rounded-lg border border-[#CFDCD5] bg-white px-5 text-[13px] font-semibold text-[#162C27] hover:border-[#125449] cursor-pointer"
                  >
                    Voltar às 17 especialidades
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    category={categoryMap[product.categoryId]}
                    onViewSheet={onSelectProduct}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Barra WhatsApp inferior */}
      <div className="border-t border-[#E4EDE8] bg-white py-3.5 px-4">
        <div className="mx-auto flex max-w-[1180px] items-center justify-center gap-2 text-center text-[13px] text-[#354943]">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="#25D366"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.39 5.078 5.203-1.359c1.469.797 3.125 1.219 4.828 1.219 5.516 0 9.969-4.453 9.969-9.969 0-2.656-1.031-5.156-2.906-7.031A9.896 9.896 0 0 0 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.359-5.156-4.563-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
          </svg>
          <span>
            Precisa de ajuda para encontrar um medicamento? Envie receita pelo
            WhatsApp para{' '}
            <a
              href={prescriptionWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#162C27] hover:text-[#125449] hover:underline"
            >
              +244 934 423 145
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
