
'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Target, Calendar, Award, BarChart3 } from 'lucide-react'
import { AnalyticsChart } from './AnalyticsChart'

interface UserStats {
  totalBets: number
  winRate: number
  totalProfit: number
  bestCategory: string
  currentStreak: number
  avgBetSize: number
}

export function AnalyticsDashboard() {
  const [stats, setStats] = useState<UserStats | null>(null)
  const [timeframe, setTimeframe] = useState('7d')
  const [loading, setLoading] = useState(true)

  // Mock data - in real app this would come from Supabase
  useEffect(() => {
    const mockStats: UserStats = {
      totalBets: 23,
      winRate: 0.67,
      totalProfit: 187.50,
      bestCategory: 'crypto',
      currentStreak: 3,
      avgBetSize: 25.40
    }
    
    setTimeout(() => {
      setStats(mockStats)
      setLoading(false)
    }, 1000)
  }, [timeframe])

  if (loading) {
    return (
      <div className="space-y-4 animate-fade-in">
        {[1, 2, 3].map(i => (
          <div key={i} className="card animate-pulse">
            <div className="h-20 bg-textSecondary/20 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Timeframe Selector */}
      <div className="flex space-x-2">
        {[
          { value: '7d', label: '7D' },
          { value: '30d', label: '30D' },
          { value: '90d', label: '90D' },
          { value: 'all', label: 'All' }
        ].map(option => (
          <button
            key={option.value}
            onClick={() => setTimeframe(option.value)}
            className={`px-3 py-1 rounded-lg text-sm transition-all duration-200 ${
              timeframe === option.value
                ? 'bg-primary text-white'
                : 'bg-surface text-textSecondary border border-textSecondary/20 hover:border-primary'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="text-accent" size={20} />
            <span className="caption">Total Bets</span>
          </div>
          <div className="text-2xl font-bold text-textPrimary">{stats.totalBets}</div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-2 mb-2">
            <Award className={`${stats.winRate >= 0.6 ? 'text-green-600' : 'text-red-600'}`} size={20} />
            <span className="caption">Win Rate</span>
          </div>
          <div className={`text-2xl font-bold ${stats.winRate >= 0.6 ? 'text-green-600' : 'text-red-600'}`}>
            {Math.round(stats.winRate * 100)}%
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-2 mb-2">
            <DollarSign className={`${stats.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`} size={20} />
            <span className="caption">Total Profit</span>
          </div>
          <div className={`text-2xl font-bold ${stats.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${stats.totalProfit.toFixed(2)}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="text-accent" size={20} />
            <span className="caption">Current Streak</span>
          </div>
          <div className="text-2xl font-bold text-textPrimary">{stats.currentStreak}</div>
          <div className="caption text-green-600">wins in a row</div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="text-accent" size={20} />
          <h2 className="heading-1">Performance Over Time</h2>
        </div>
        <AnalyticsChart timeframe={timeframe} />
      </div>

      {/* Category Breakdown */}
      <div className="card">
        <h2 className="heading-1 mb-4">Performance by Category</h2>
        <div className="space-y-3">
          {[
            { category: 'crypto', bets: 12, winRate: 0.75, profit: 150.20 },
            { category: 'defi', bets: 8, winRate: 0.625, profit: 45.30 },
            { category: 'stocks', bets: 3, winRate: 0.33, profit: -8.00 }
          ].map(cat => (
            <div key={cat.category} className="flex justify-between items-center p-3 bg-bg rounded-lg">
              <div className="flex-1">
                <div className="font-semibold text-textPrimary capitalize">{cat.category}</div>
                <div className="caption">{cat.bets} bets</div>
              </div>
              <div className="text-right">
                <div className={`font-semibold ${cat.winRate >= 0.6 ? 'text-green-600' : 'text-red-600'}`}>
                  {Math.round(cat.winRate * 100)}%
                </div>
                <div className={`caption ${cat.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${cat.profit.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights & Recommendations */}
      <div className="card bg-accent/5 border-accent/20">
        <h2 className="heading-1 mb-3 text-accent">Personalized Insights</h2>
        <div className="space-y-2">
          <p className="text-sm text-textSecondary">
            • Your crypto predictions show strong performance (75% win rate)
          </p>
          <p className="text-sm text-textSecondary">
            • Consider increasing bet sizes in crypto markets where you excel
          </p>
          <p className="text-sm text-textSecondary">
            • Your current 3-win streak suggests good momentum
          </p>
        </div>
        
        <button className="btn-accent mt-4 w-full">
          Get Detailed Analysis ($2.00)
        </button>
      </div>
    </div>
  )
}
