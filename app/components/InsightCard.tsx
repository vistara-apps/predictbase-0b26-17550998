
'use client'

import { Brain, TrendingUp, Users, Star, ExternalLink } from 'lucide-react'

interface Insight {
  type: 'sentiment' | 'trend' | 'expert'
  title: string
  content: string
  source: string
  confidence: number
}

interface InsightCardProps {
  insight: Insight
}

export function InsightCard({ insight }: InsightCardProps) {
  const getIcon = () => {
    switch (insight.type) {
      case 'sentiment':
        return <Users size={18} className="text-blue-600" />
      case 'trend':
        return <TrendingUp size={18} className="text-green-600" />
      case 'expert':
        return <Star size={18} className="text-purple-600" />
      default:
        return <Brain size={18} className="text-accent" />
    }
  }

  const getTypeColor = () => {
    switch (insight.type) {
      case 'sentiment': return 'text-blue-600'
      case 'trend': return 'text-green-600'
      case 'expert': return 'text-purple-600'
      default: return 'text-accent'
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600'
    if (confidence >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="card hover:shadow-lg transition-all duration-200">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-1">
          {getIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`font-semibold ${getTypeColor()}`}>
              {insight.title}
            </h3>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${getConfidenceColor(insight.confidence)}`}>
                {Math.round(insight.confidence * 100)}%
              </span>
              <ExternalLink size={14} className="text-textSecondary" />
            </div>
          </div>
          
          <p className="text-textSecondary text-sm mb-2 leading-relaxed">
            {insight.content}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="caption">
              Source: {insight.source}
            </span>
            
            <div className="w-20 bg-gray-200 rounded-full h-1.5">
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  insight.confidence >= 0.8 ? 'bg-green-600' :
                  insight.confidence >= 0.6 ? 'bg-yellow-600' : 'bg-red-600'
                }`}
                style={{ width: `${insight.confidence * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
