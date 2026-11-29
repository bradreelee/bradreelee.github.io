import { useEffect, useRef, useState } from 'react';

// Two versions of the same screen from the post: one that chains effects into state,
// and one that derives everything during render. The render counter makes the
// extra renders from the effect chain visible.

type Product = { id: number; name: string; category: string; price: number };

const PRODUCTS: Product[] = [
  { id: 1, name: 'Studio Wireless Pro', category: 'audio', price: 249000 },
  { id: 2, name: 'Buds Air', category: 'audio', price: 129000 },
  { id: 3, name: 'Fit Band 5', category: 'wearable', price: 89000 },
  { id: 4, name: 'Smart Watch S', category: 'wearable', price: 329000 },
  { id: 5, name: 'USB-C Charger', category: 'accessory', price: 39000 },
  { id: 6, name: 'Travel Case', category: 'accessory', price: 25000 },
];

const field = 'h-9 rounded-lg border border-gray-200 bg-white px-2 text-sm';

function SearchInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      className={`${field} min-w-0 flex-1`}
      placeholder="Search (case-sensitive)"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function CategorySelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select className={field} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="all">All</option>
      <option value="audio">Audio</option>
      <option value="wearable">Wearable</option>
      <option value="accessory">Accessory</option>
    </select>
  );
}

function SortSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select className={field} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="asc">Price ↑</option>
      <option value="desc">Price ↓</option>
    </select>
  );
}

function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {products.map((p) => (
        <li key={p.id} className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
          <p className="truncate text-sm font-medium">{p.name}</p>
          <p className="text-xs text-gray-500">₩{p.price.toLocaleString('ko-KR')}</p>
        </li>
      ))}
    </ul>
  );
}

function Shell({ renders, children }: { renders: number; children: React.ReactNode }) {
  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4">
      {children}
      <p className="self-end rounded-md bg-gray-900 px-2 py-0.5 font-mono text-xs text-white">
        renders: {renders}
      </p>
    </div>
  );
}

export function ProductListWithEffects({ products = PRODUCTS }: { products?: Product[] }) {
  const renders = useRef(0);
  renders.current += 1;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [sortedProducts, setSortedProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const filtered = products.filter(
      (product) => product.name.includes(query) && (category === 'all' || product.category === category),
    );
    setFilteredProducts(filtered);
  }, [products, query, category]);

  useEffect(() => {
    const sorted = [...filteredProducts].sort((a, b) =>
      sortOrder === 'asc' ? a.price - b.price : b.price - a.price,
    );
    setSortedProducts(sorted);
  }, [filteredProducts, sortOrder]);

  useEffect(() => {
    setTotalCount(sortedProducts.length);
  }, [sortedProducts]);

  return (
    <Shell renders={renders.current}>
      <div className="flex gap-2">
        <SearchInput value={query} onChange={setQuery} />
        <CategorySelect value={category} onChange={setCategory} />
        <SortSelect value={sortOrder} onChange={setSortOrder} />
      </div>
      <p className="text-sm text-gray-500">{totalCount} products found</p>
      <ProductGrid products={sortedProducts} />
    </Shell>
  );
}

export function ProductListDerived({ products = PRODUCTS }: { products?: Product[] }) {
  const renders = useRef(0);
  renders.current += 1;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  const filteredProducts = products.filter(
    (product) => product.name.includes(query) && (category === 'all' || product.category === category),
  );
  const sortedProducts = [...filteredProducts].sort((a, b) =>
    sortOrder === 'asc' ? a.price - b.price : b.price - a.price,
  );
  const totalCount = sortedProducts.length;

  return (
    <Shell renders={renders.current}>
      <div className="flex gap-2">
        <SearchInput value={query} onChange={setQuery} />
        <CategorySelect value={category} onChange={setCategory} />
        <SortSelect value={sortOrder} onChange={setSortOrder} />
      </div>
      <p className="text-sm text-gray-500">{totalCount} products found</p>
      <ProductGrid products={sortedProducts} />
    </Shell>
  );
}
