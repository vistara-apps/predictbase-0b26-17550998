
'use client'

import { useMiniKit, useAddFrame, useOpenUrl, usePrimaryButton } from '@coinbase/onchainkit/minikit'
import { useEffect, useState } from 'react'
import { MarketFeed } from './components/MarketFeed'
import { AnalyticsDashboard } from './components/AnalyticsDashboard'
import { MarketDetails } from './components/MarketDetails'
import { TrendingUp, BarChart3, Target } from 'lucide-react'

export default function PredictBase() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [activeTab, setActiveTab] = useState('feed')
  const [selectedMarket, setSelectedMarket] = useState(null)
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  const handleAddFrame = async () => {
    const result = await addFrame()
    if (result) {
      console.log('Frame added:', result.url, result.token)
    }
  }

  usePrimaryButton(
    { text: selectedMarket ? 'Back to Markets' : 'Refresh Markets' },
    () => {
      if (selectedMarket) {
        setSelectedMarket(null)
      } else {
        window.location.reload()
      }
    }
  )

  const renderContent = () => {
    if (selectedMarket) {
      return <MarketDetails market={selectedMarket} onBack={() => setSelectedMarket(null)} />
    }

    switch (activeTab) {
      case 'feed':
        return <MarketFeed onSelectMarket={setSelectedMarket} />
      case 'analytics':
        return <AnalyticsDashboard />
      default:
        return <MarketFeed onSelectMarket={setSelectedMarket} />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-xl mx-auto px-4">
        {/* Header */}
        <header className="flex justify-between items-center py-4 border-b border-textSecondary/10">
          <div>
            <h1 className="display text-primary">PredictBase</h1>
            <p className="caption">Navigate the Base prediction market landscape</p>
          </div>
          {context && !context.client.added && (
            <button
              onClick={handleAddFrame}
              className="btn-primary text-sm"
            >
              Save App
            </button>
          )}
        </header>

        {/* Navigation */}
        {!selectedMarket && (
          <nav className="flex space-x-1 py-4">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'feed' 
                  ? 'bg-primary text-white' 
                  : 'text-textSecondary hover:bg-surface'
              }`}
            >
              <TrendingUp size={18} />
              <span>Markets</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'analytics' 
                  ? 'bg-primary text-white' 
                  : 'text-textSecondary hover:bg-surface'
              }`}
            >
              <BarChart3 size={18} />
              <span>Analytics</span>
            </button>
          </nav>
        )}

        {/* Content */}
        <main className="pb-20">
          {renderContent()}
        </main>

        {/* Footer */}
        <footer className="fixed bottom-0 left-0 right-0 bg-surface border-t border-textSecondary/10 py-3">
          <div className="max-w-xl mx-auto px-4 text-center">
            <button
              onClick={() => openUrl('https://base.org')}
              className="caption text-accent hover:text-accent/80 transition-colors"
            >
              Built on Base
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
