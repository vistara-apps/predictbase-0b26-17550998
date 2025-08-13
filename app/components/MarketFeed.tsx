
'use client'

import { useState, useEffect } from 'react'
import { MarketCard } from './MarketCard'
import { Search, Filter } from 'lucide-react'

interface Market {
  id: string
  title: string
  description: string
  category: string
  odds: number
  volume: number
  endDate: string
  provider: string
}

interface MarketFeedProps {
  onSelectMarket: (market: Market) => void
}

export function MarketFeed({ onSelectMarket }: MarketFeedProps) {
  const [markets, setMarkets] = useState<Market[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  // Mock data - in real app this would come from Bitquery API
  useEffect(() => {
    const mockMarkets: Market[] = [
      {
        id: '1',
        title: 'ETH to reach $4000 by end of month',
        description: 'Will Ethereum price reach $4000 USD by the end of this month?',
        category: 'crypto',
        odds: 0.65,
        volume: 125000,
        endDate: '2024-01-31',
        provider: 'Polymarket'
      },
      {
        id: '2',
        title: 'Base TVL to exceed $2B',
        description: 'Will Base network total value locked exceed $2 billion?',
        category: 'defi',
        odds: 0.78,
        volume: 89000,
        endDate: '2024-02-15',
        provider: 'Augur'
      },
      {
        id: '3',
        title: 'Coinbase stock above $100',
        description: 'Will Coinbase stock price close above $100 this quarter?',
        category: 'stocks',
        odds: 0.42,
        volume: 67000,
        endDate: '2024-03-31',
        provider: 'Polymarket'
      },
      {
        id: '4',
        title: 'Bitcoin ETF approval impact',
        description: 'Will Bitcoin price increase by 20% within 30 days of next ETF approval?',
        category: 'crypto',
        odds: 0.71,
        volume: 203000,
        endDate: '2024-02-28',
        provider: 'Augur'
      }
    ]
    
    setTimeout(() => {
      setMarkets(mockMarkets)
      setLoading(false)
    }, 1000)
  }, [])

  const categories = ['all', 'crypto', 'defi', 'stocks', 'sports', 'politics']

  const filteredMarkets = markets.filter(market => {
    const matchesSearch = market.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         market.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || market.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="space-y-4 animate-fade-in">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 bg-textSecondary/20 rounded mb-2"></div>
            <div className="h-3 bg-textSecondary/20 rounded mb-4 w-3/4"></div>
            <div className="flex justify-between">
              <div className="h-3 bg-textSecondary/20 rounded w-16"></div>
              <div className="h-3 bg-textSecondary/20 rounded w-20"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Search and Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" size={18} />
          <input
            type="text"
            placeholder="Search markets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-10"
          />
        </div>
        
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-accent text-white'
                  : 'bg-surface text-textSecondary border border-textSecondary/20 hover:border-accent'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Market Grid */}
      <div className="grid gap-4">
        {filteredMarkets.map((market, index) => (
          <div
            key={market.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <MarketCard
              market={market}
              onClick={() => onSelectMarket(market)}
            />
          </div>
        ))}
      </div>

      {filteredMarkets.length === 0 && (
        <div className="text-center py-8">
          <div className="text-textSecondary text-4xl mb-2">🔍</div>
          <p className="text-textSecondary">No markets found matching your criteria</p>
        </div>
      )}
    </div>
  )
}
