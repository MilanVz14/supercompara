import { SUPERMARKETS } from '../data/products'
import { Tag, TrendingDown } from 'lucide-react'
function PriceBar({ price, maxPrice }) {
  const pct = maxPrice > 0 ? (price / maxPrice) * 100 : 0
  return <div className="price-bar-track"><div className="price-bar-fill" style={{ width: `${pct}%` }} /></div>
}
export function ProductCard({ product }) {
  const { name, category, unit, prices, cheapest, savings, savingsPct, maxPrice } = product
  return (
    <div className="product-card">
      <div className="card-top">
        <div className="card-category"><Tag size={11} /><span>{category}</span></div>
        {savings > 0 && <div className="savings-badge"><TrendingDown size={11} /><span>Ahorra €{savings}</span></div>}
      </div>
      <h3 className="card-name">{name}</h3>
      <p className="card-unit">{unit}</p>
      <div className="prices-grid">
        {SUPERMARKETS.map(sm => {
          const price = prices[sm.key]
          const isCheapest = cheapest.includes(sm.key)
          return (
            <div key={sm.key} className={`price-row ${isCheapest ? 'price-row--best' : ''}`} style={isCheapest ? { borderColor: sm.color, background: sm.bg } : {}}>
              <div className="price-store-label">
                {isCheapest && <span className="cheapest-dot" style={{ background: sm.color }} />}
                <span className="price-store-name" style={isCheapest ? { color: sm.textColor, fontWeight: 600 } : {}}>{sm.label}</span>
              </div>
              <div className="price-value-col">
                <PriceBar price={price} maxPrice={maxPrice} />
                <span className="price-amount" style={isCheapest ? { color: sm.color } : {}}>{price != null ? `€${price.toFixed(2)}` : '—'}</span>
              </div>
            </div>
          )
        })}
      </div>
      {savings > 0 && <div className="card-footer"><span className="saving-text">Ahorro vs. más caro: <strong>€{savings} ({savingsPct}%)</strong></span></div>}
    </div>
  )
}
