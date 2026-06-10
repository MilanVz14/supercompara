import { Trophy, Award } from 'lucide-react'
import { SUPERMARKETS } from '../data/products'
export function WinnerBanner({ stats }) {
  if (!stats) return null
  const { wins } = stats
  const sorted = SUPERMARKETS.slice().sort((a, b) => wins[b.key] - wins[a.key])
  const winner = sorted[0]
  return (
    <div className="winner-banner">
      <div className="winner-inner">
        <div className="winner-left">
          <Trophy size={32} className="trophy-icon" />
          <div>
            <p className="winner-label">El más económico en general</p>
            <h2 className="winner-name" style={{ color: winner.color }}>{winner.label}</h2>
          </div>
        </div>
        <div className="winner-scoreboard">
          {sorted.map((sm, i) => (
            <div key={sm.key} className={`score-item ${i === 0 ? 'score-first' : ''}`}>
              <div className="score-rank">{i === 0 ? <Trophy size={14} /> : <Award size={14} />}<span>{i + 1}º</span></div>
              <span className="score-name" style={{ color: sm.color }}>{sm.label}</span>
              <span className="score-wins">{wins[sm.key]} productos</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
