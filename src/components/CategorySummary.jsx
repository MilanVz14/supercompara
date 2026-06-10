import { PRODUCTS_SEED, SUPERMARKETS, CATEGORIES } from '../data/products'
import { useMemo } from 'react'
export function CategorySummary() {
  const data = useMemo(() => {
    return CATEGORIES.map(cat => {
      const catProducts = PRODUCTS_SEED.filter(p => p.category === cat)
      const totals = {}
      SUPERMARKETS.forEach(sm => { totals[sm.key] = catProducts.reduce((s, p) => s + (p[sm.key] || 0), 0) })
      const min = Math.min(...Object.values(totals))
      const cheapest = SUPERMARKETS.find(sm => totals[sm.key] === min)
      return { cat, totals, cheapest, count: catProducts.length }
    })
  }, [])
  const maxTotal = Math.max(...data.flatMap(d => Object.values(d.totals)))
  return (
    <div className="cat-summary">
      <h2 className="section-title">Resumen por categoría</h2>
      <p className="section-sub">Gasto total comparado si compras todos los productos de cada categoría</p>
      <div className="cat-grid">
        {data.map(({ cat, totals, cheapest, count }) => (
          <div key={cat} className="cat-card">
            <div className="cat-header"><span className="cat-name">{cat}</span><span className="cat-count">{count} prods.</span></div>
            <div className="cat-bars">
              {SUPERMARKETS.map(sm => {
                const val = totals[sm.key]
                const pct = (val / maxTotal) * 100
                const isBest = cheapest?.key === sm.key
                return (
                  <div key={sm.key} className="cat-bar-row">
                    <span className="cat-bar-label">{sm.label.slice(0, 3).toUpperCase()}</span>
                    <div className="cat-bar-track"><div className="cat-bar-fill" style={{ width: `${pct}%`, background: sm.color, opacity: isBest ? 1 : 0.45 }} /></div>
                    <span className="cat-bar-val" style={{ color: isBest ? sm.color : undefined, fontWeight: isBest ? 700 : 400 }}>€{val.toFixed(2)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
