
'use client'

import { TrendingUp, Users, Calendar, ExternalLink } from 'lucide-react'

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

interface MarketCardProps {
  market: Market
  onClick: () => void
  variant?: 'default' | 'compact'
}

export function MarketCard({ market, onClick, variant = 'default' }: MarketCardProps) {
  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `$${(volume / 1000000).toFixed(1)}M`
    } else if (volume >= 1000) {
      return `$${(volume / 1000).toFixed(0)}K`
    }
    return `$${volume}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'crypto': return 'bg-orange-100 text-orange-700'
      case 'defi': return 'bg-blue-100 text-blue-700'
      case 'stocks': return 'bg-green-100 text-green-700'
      case 'sports': return 'bg-purple-100 text-purple-700'
      case 'politics': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  if (variant === 'compact') {
    return (
      <div
        onClick={onClick}
        className="card hover:shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1"
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-textPrimary line-clamp-2 flex-1">{market.title}</h3>
          <ExternalLink size={16} className="text-textSecondary ml-2 flex-shrink-0" />
        </div>
        
        <div className="flex justify-between items-center">
          <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(market.category)}`}>
            {market.category}
          </span>
          <div className="text-right">
            <div className="font-bold text-accent">{Math.round(market.odds * 100)}%</div>
            <div className="caption">{formatVolume(market.volume)}</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      onClick={onClick}
      className="card hover:shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(market.category)}`}>
              {market.category}
            </span>
            <span className="caption">{market.provider}</span>
          </div>
          <h3 className="heading-1 text-textPrimary mb-2">{market.title}</h3>
          <p className="caption line-clamp-2">{market.description}</p>
        </div>
        <ExternalLink size={20} className="text-textSecondary ml-4 flex-shrink-0" />
      </div>

      <div className="grid grid-cols-3 gap-4 pt-3 border-t border-textSecondary/10">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <TrendingUp size={16} className="text-accent" />
          </div>
          <div className="font-bold text-accent">{Math.round(market.odds * 100)}%</div>
          <div className="caption">Yes Odds</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Users size={16} className="text-textSecondary" />
          </div>
          <div className="font-semibold text-textPrimary">{formatVolume(market.volume)}</div>
          <div className="caption">Volume</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Calendar size={16} className="text-textSecondary" />
          </div>
          <div className="font-semibold text-textPrimary">{formatDate(market.endDate)}</div>
          <div className="caption">Ends</div>
        </div>
      </div>
    </div>
  )
}
