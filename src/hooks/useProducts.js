import { useState, useEffect, useMemo } from 'react'
import { PRODUCTS_SEED } from '../data/products'

let supabase = null
try {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (url && key && url !== 'YOUR_SUPABASE_URL') {
    import('../lib/supabase').then(m => { supabase = m.supabase })
  }
} catch {}

export function useProducts({ category = 'all', search = '', sortBy = 'name' } = {}) {
  const [rawProducts, setRawProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [source, setSource] = useState('local')

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      try {
        if (supabase) {
          const { data, error: sbError } = await supabase.from('products').select('*').order('name')
          if (!sbError && data?.length > 0) {
            setRawProducts(data)
            setSource('supabase')
            setLoading(false)
            return
          }
        }
        await new Promise(r => setTimeout(r, 300))
        setRawProducts(PRODUCTS_SEED)
        setSource('local')
      } catch (e) {
        setError(e.message)
        setRawProducts(PRODUCTS_SEED)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const products = useMemo(() => {
    let filtered = rawProducts
    if (category !== 'all') filtered = filtered.filter(p => p.category === category)
    if (search.trim()) {
      const q = search.toLowerCase()
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q))
    }
    return filtered.map(p => {
      const prices = { mercadona: p.mercadona, carrefour: p.carrefour, alcampo: p.alcampo }
      const values = Object.values(prices).filter(Boolean)
      const minPrice = Math.min(...values)
      const maxPrice = Math.max(...values)
      const cheapest = Object.entries(prices).filter(([, v]) => v === minPrice).map(([k]) => k)
      const savings = +(maxPrice - minPrice).toFixed(2)
      const savingsPct = +((savings / maxPrice) * 100).toFixed(1)
      return { ...p, prices, minPrice, maxPrice, cheapest, savings, savingsPct }
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.minPrice - b.minPrice
      if (sortBy === 'price_desc') return b.minPrice - a.minPrice
      if (sortBy === 'savings') return b.savings - a.savings
      return a.name.localeCompare(b.name)
    })
  }, [rawProducts, category, search, sortBy])

  const stats = useMemo(() => {
    if (!rawProducts.length) return null
    const wins = { mercadona: 0, carrefour: 0, alcampo: 0 }
    rawProducts.forEach(p => {
      const prices = { mercadona: p.mercadona, carrefour: p.carrefour, alcampo: p.alcampo }
      const min = Math.min(...Object.values(prices))
      Object.entries(prices).forEach(([k, v]) => { if (v === min) wins[k]++ })
    })
    const totalSavings = rawProducts.reduce((acc, p) => {
      const prices = [p.mercadona, p.carrefour, p.alcampo]
      return acc + Math.max(...prices) - Math.min(...prices)
    }, 0)
    return { wins, totalProducts: rawProducts.length, totalSavings: +totalSavings.toFixed(2) }
  }, [rawProducts])

  return { products, loading, error, stats, source }
}
