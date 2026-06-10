import { TrendingDown } from 'lucide-react'
export function Header({ stats }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo-group">
          <div className="logo-icon"><TrendingDown size={22} /></div>
          <div>
            <h1 className="logo-text">SuperCompara</h1>
            <p className="logo-sub">Precios al descubierto · España</p>
          </div>
        </div>
        {stats && (
          <div className="header-stats">
            <div className="stat-chip"><span className="stat-num">{stats.totalProducts}</span><span className="stat-label">productos</span></div>
            <div className="stat-chip accent"><span className="stat-num">€{stats.totalSavings.toFixed(2)}</span><span className="stat-label">ahorro máx. total</span></div>
          </div>
        )}
      </div>
    </header>
  )
}
