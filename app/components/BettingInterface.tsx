'use client'

import React from 'react'
import { useState } from 'react'
import { ArrowLeft, DollarSign, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'
import { ConnectWallet, ConnectWalletText, Wallet, WalletDropdown, WalletDropdownDisconnect } from '@coinbase/onchainkit/wallet'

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

interface BettingInterfaceProps {
  market: Market
  onBack: () => void
}

export default function BettingInterface({ market, onBack }: BettingInterfaceProps) {
  const [selectedPrediction, setSelectedPrediction] = useState<'yes' | 'no' | null>(null)
  const [betAmount, setBetAmount] = useState('')
  const [isConfirming, setIsConfirming] = useState(false)

  const handlePlaceBet = () => {
    if (!selectedPrediction || !betAmount) return
    setIsConfirming(true)
    // Simulate transaction
    setTimeout(() => {
      setIsConfirming(false)
      alert('Bet placed successfully!')
      onBack()
    }, 2000)
  }

  const potentialPayout = betAmount ? (parseFloat(betAmount) * market.odds).toFixed(2) : '0'

  return (
    <div className="min-h-screen bg-bg">
      <div className="container">
        <header className="flex items-center justify-between py-4 border-b border-gray-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <Wallet className="z-10">
            <ConnectWallet>
              <ConnectWalletText>Connect</ConnectWalletText>
            </ConnectWallet>
            <WalletDropdown>
              <WalletDropdownDisconnect />
            </WalletDropdown>
          </Wallet>
        </header>

        <div className="py-6">
          <div className="bg-surface rounded-lg p-6 shadow-card mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md">
                {market.category}
              </span>
              <span className="text-caption">{market.provider}</span>
            </div>
            <h1 className="text-xl font-bold mb-3">{market.title}</h1>
            <p className="text-textSecondary mb-4">{market.description}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-caption">Current Odds</span>
                <p className="font-semibold">{market.odds}x</p>
              </div>
              <div>
                <span className="text-caption">Volume</span>
                <p className="font-semibold">{market.volume}</p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-lg p-6 shadow-card mb-6">
            <h2 className="text-lg font-bold mb-4">Make Your Prediction</h2>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => setSelectedPrediction('yes')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedPrediction === 'yes'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <TrendingUp className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <span className="font-semibold text-green-700">YES</span>
              </button>
              
              <button
                onClick={() => setSelectedPrediction('no')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedPrediction === 'no'
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-red-300'
                }`}
              >
                <TrendingDown className="w-6 h-6 text-red-500 mx-auto mb-2" />
                <span className="font-semibold text-red-700">NO</span>
              </button>
            </div>

            {selectedPrediction && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Bet Amount (USDC)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={betAmount}
                      onChange={(e) => setBetAmount(e.target.value)}
                      placeholder="0.00"
                      className="input-field pl-10 w-full"
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                {betAmount && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-caption">Potential Payout</span>
                      <span className="font-semibold text-green-600">${potentialPayout}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-caption">Potential Profit</span>
                      <span className="font-semibold text-green-600">
                        ${(parseFloat(potentialPayout) - parseFloat(betAmount)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handlePlaceBet}
                  disabled={!betAmount || parseFloat(betAmount) <= 0 || isConfirming}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isConfirming ? 'Placing Bet...' : `Place ${selectedPrediction.toUpperCase()} Bet`}
                </button>
              </div>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">Risk Warning</h3>
                <p className="text-sm text-yellow-700">
                  Prediction markets involve risk. Only bet what you can afford to lose.
                  Past performance does not guarantee future results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
