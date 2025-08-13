'use client'

import React from 'react'
import { useState } from 'react'
import { ArrowLeft, TrendingUp, Users, Calendar, DollarSign, Brain, AlertCircle } from 'lucide-react'
import BettingInterface from './BettingInterface'
import { InsightCard } from './InsightCard'

interface Market {
  id: string
  title: string
  description: string
  category: string
  odds: number
  volume: string
  endDate: string
  provider: string
}

interface Insight {
  id: string
  type: 'sentiment' | 'trend' | 'expert'
  content: string
  source: string
  timestamp: string
}

interface MarketDetailsProps {
  market: Market
  onBack: () => void
}

export function MarketDetails({ market, onBack }: MarketDetailsProps) {
  const [showBetting, setShowBetting] = useState(false)
  const [insights] = useState<Insight[]>([
    {
      id: '1',
      type: 'sentiment',
      content: 'Community sentiment is 68% bullish based on recent Farcaster discussions.',
      source: 'Social Analysis',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      type: 'trend',
      content: 'Trading volume has increased 45% in the last 24 hours, indicating growing interest.',
      source: 'Market Data',
      timestamp: '4 hours ago'
    }
  ])

  if (showBetting) {
    return <BettingInterface market={market} onBack={() => setShowBetting(false)} />
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="container">
        <header className="flex items-center justify-between py-4 border-b border-gray-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Markets
          </button>
        </header>

        <div className="py-6">
          <div className="bg-surface rounded-lg p-6 shadow-card mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md font-medium">
                {market.category}
              </span>
              <span className="text-caption">{market.provider}</span>
            </div>
            
            <h1 className="text-2xl font-bold mb-4">{market.title}</h1>
            <p className="text-textSecondary mb-6 leading-relaxed">{market.description}</p>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-caption">Current Odds</p>
                  <p className="font-bold text-lg">{market.odds}x</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-caption">Total Volume</p>
                  <p className="font-bold text-lg">{market.volume}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="text-caption">Ends</p>
                  <p className="font-bold">{market.endDate}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-caption">Participants</p>
                  <p className="font-bold">1,247</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowBetting(true)}
              className="btn-primary w-full"
            >
              Place Bet
            </button>
          </div>

          <div className="bg-surface rounded-lg p-6 shadow-card mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-bold">Market Insights</h2>
            </div>
            
            <div className="space-y-4">
              {insights.map((insight) => (
                <InsightCard key={insight.id} insight={insight} />
              ))}
            </div>
            
            <button className="w-full mt-4 px-4 py-2 border border-primary text-primary rounded-md hover:bg-primary/5 transition-colors">
              Get Premium Insights ($0.50)
            </button>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">Market Risk</h3>
                <p className="text-sm text-yellow-700">
                  This market involves financial risk. Outcomes are uncertain and past performance 
                  does not guarantee future results. Only participate with funds you can afford to lose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
