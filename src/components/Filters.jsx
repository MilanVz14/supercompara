import { Search, SlidersHorizontal } from 'lucide-react'
import { CATEGORIES } from '../data/products'
const SORT_OPTIONS = [
  { value: 'name', label: 'Nombre A-Z' },
  { value: 'price_asc', label: 'Precio menor' },
  { value: 'price_desc', label: 'Precio mayor' },
  { value: 'savings', label: 'Mayor ahorro' },
]
export function Filters({ search, setSearch, category, setCategory, sortBy, setSortBy, count }) {
  return (
    <div className="filters-bar">
      <div className="search-wrap">
        <Search size={16} className="search-icon" />
        <input type="text" placeholder="Buscar producto..." value={search} onChange={e => setSearch(e.target.value)} className="search-input" />
      </div>
      <div className="filter-controls">
        <SlidersHorizontal size={15} className="filter-icon" />
        <select value={category} onChange={e => setCategory(e.target.value)} className="select-input">
          <option value="all">Todas las categorías</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="select-input">
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <div className="result-count">{count} producto{count !== 1 ? 's' : ''}</div>
    </div>
  )
}
