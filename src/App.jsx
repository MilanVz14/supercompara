import { useState } from 'react'
import { useProducts } from './hooks/useProducts'
import { Header } from './components/Header'
import { WinnerBanner } from './components/WinnerBanner'
import { Filters } from './components/Filters'
import { ProductCard } from './components/ProductCard'
import { CategorySummary } from './components/CategorySummary'
import { Loader2, AlertCircle, Database } from 'lucide-react'

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [view, setView] = useState('products')
  const { products, loading, error, stats, source } = useProducts({ category, search, sortBy })
  return (
    <div className="app">
      <Header stats={stats} />
      <main className="main">
        <div className="source-pill"><Database size={12} /><span>{source === 'supabase' ? 'Datos desde Supabase' : 'Datos de muestra locales'}</span></div>
        <WinnerBanner stats={stats} />
        <div className="view-tabs">
          <button className={`view-tab ${view === 'products' ? 'active' : ''}`} onClick={() => setView('products')}>Todos los productos</button>
          <button className={`view-tab ${view === 'categories' ? 'active' : ''}`} onClick={() => setView('categories')}>Por categoría</button>
        </div>
        {view === 'products' && (
          <>
            <Filters search={search} setSearch={setSearch} category={category} setCategory={setCategory} sortBy={sortBy} setSortBy={setSortBy} count={products.length} />
            {loading && <div className="loading-state"><Loader2 size={28} className="spin" /><p>Cargando precios...</p></div>}
            {error && <div className="error-state"><AlertCircle size={20} /><p>{error}</p></div>}
            {!loading && (
              <div className="products-grid">
                {products.map(product => <ProductCard key={product.id} product={product} />)}
                {products.length === 0 && <div className="empty-state"><p>No se encontraron productos.</p></div>}
              </div>
            )}
          </>
        )}
        {view === 'categories' && <CategorySummary />}
      </main>
      <footer className="footer">
        <p>SuperCompara · Precios orientativos 2024 · No afiliado a ningún supermercado</p>
      </footer>
    </div>
  )
}
