import { useEffect, useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header, PageId } from './components/Header';
import { HomePage } from './components/HomePage';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { OrderListDrawer } from './components/OrderListDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductsPage } from './components/ProductsPage';
import { CATEGORY_MAP } from './data/categories';
import { CatalogRegimeTab, SpecialtyGroupId } from './data/catalogGroups16';
import { PRODUCTS } from './data/products';
import { OrderItem, Product, SortOption } from './types/pharmacy';
import { getPublishedProducts } from './utils/catalog';
import {
  addOrUpdateOrderItem,
  removeOrderItem,
  setOrderItemQuantity,
} from './utils/orderList';

const ORDER_STORAGE_KEY = 'nossa_farma_order_list_v1';

function parseHashToPage(hash: string): PageId {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (clean === 'produtos' || clean === 'sobre' || clean === 'contactos') {
    return clean;
  }
  return 'inicio';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'inicio';
    return parseHashToPage(window.location.hash);
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState<SpecialtyGroupId | null>(null);
  const [activeTab, setActiveTab] = useState<CatalogRegimeTab>('all');
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const [orderItems, setOrderItems] = useState<OrderItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(ORDER_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orderItems));
    } catch {
      // ignore
    }
  }, [orderItems]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigatePage = (page: PageId) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const nextHash = `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resetToCatalogHome = () => {
    setSelectedGroupId(null);
    setActiveTab('all');
    setSearchQuery('');
    setShowAllGrid(false);
    navigatePage('produtos');
  };

  const handleOpenProductsTarget = (
    groupId: SpecialtyGroupId | null,
    tab: CatalogRegimeTab
  ) => {
    setSearchQuery('');
    setSelectedGroupId(groupId);
    setActiveTab(tab);
    setShowAllGrid(false);
    navigatePage('produtos');
  };

  const publishedProducts = useMemo(() => getPublishedProducts(PRODUCTS), []);

  const handleAddToOrder = (product: Product, quantity: number) => {
    setOrderItems((prev) => addOrUpdateOrderItem(prev, product, CATEGORY_MAP, quantity));
  };

  const handleUpdateOrderQuantity = (productId: string, nextQuantity: number) => {
    setOrderItems((prev) => setOrderItemQuantity(prev, productId, nextQuantity));
  };

  const handleRemoveOrderItem = (productId: string) => {
    setOrderItems((prev) => removeOrderItem(prev, productId));
  };

  const handleClearOrder = () => {
    setOrderItems([]);
  };

  const activeProductOrderItem = activeProduct
    ? orderItems.find((item) => item.productId === activeProduct.id)
    : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F6F4] text-[#162C27]">
      <Header
        activePage={activePage}
        onNavigatePage={(page) => {
          if (page === 'produtos') {
            resetToCatalogHome();
          } else {
            navigatePage(page);
          }
        }}
      />

      <main className="flex-1">
        {activePage === 'inicio' && (
          <HomePage
            onNavigatePage={navigatePage}
            onOpenProductsTarget={handleOpenProductsTarget}
          />
        )}

        {activePage === 'produtos' && (
          <ProductsPage
            products={publishedProducts}
            categoryMap={CATEGORY_MAP}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedGroupId={selectedGroupId}
            onSelectGroup={setSelectedGroupId}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            showAllGrid={showAllGrid}
            onSetShowAllGrid={setShowAllGrid}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onNavigatePage={navigatePage}
            onSelectProduct={setActiveProduct}
          />
        )}

        {activePage === 'sobre' && (
          <AboutPage onNavigatePage={navigatePage} />
        )}

        {activePage === 'contactos' && (
          <ContactPage onNavigatePage={navigatePage} />
        )}
      </main>

      <Footer
        onNavigatePage={(page) => {
          if (page === 'produtos') {
            resetToCatalogHome();
          } else {
            navigatePage(page);
          }
        }}
        onOpenLegal={setLegalDoc}
      />

      <ProductDetailModal
        product={activeProduct}
        category={activeProduct ? CATEGORY_MAP[activeProduct.categoryId] : undefined}
        existingOrderItem={activeProductOrderItem}
        onClose={() => setActiveProduct(null)}
        onAddToOrder={handleAddToOrder}
        onUpdateOrderQuantity={handleUpdateOrderQuantity}
        onOpenOrderList={() => {
          setActiveProduct(null);
          setOrderDrawerOpen(true);
        }}
      />

      <OrderListDrawer
        isOpen={orderDrawerOpen}
        items={orderItems}
        onClose={() => setOrderDrawerOpen(false)}
        onUpdateQuantity={handleUpdateOrderQuantity}
        onRemoveItem={handleRemoveOrderItem}
        onClearAll={handleClearOrder}
        onContinueBrowsing={() => {
          setOrderDrawerOpen(false);
          navigatePage('produtos');
        }}
      />

      <LegalModal
        docType={legalDoc}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
