
'use client'

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

interface AnalyticsChartProps {
  timeframe: string
  variant?: 'line' | 'bar' | 'pie'
}

export function AnalyticsChart({ timeframe, variant = 'line' }: AnalyticsChartProps) {
  // Mock chart data based on timeframe
  const getChartData = () => {
    switch (timeframe) {
      case '7d':
        return [
          { date: 'Jan 1', profit: 0, bets: 0 },
          { date: 'Jan 2', profit: 25, bets: 2 },
          { date: 'Jan 3', profit: 45, bets: 4 },
          { date: 'Jan 4', profit: 30, bets: 6 },
          { date: 'Jan 5', profit: 75, bets: 9 },
          { date: 'Jan 6', profit: 120, bets: 12 },
          { date: 'Jan 7', profit: 187.50, bets: 15 },
        ]
      case '30d':
        return [
          { date: 'Week 1', profit: 45, bets: 5 },
          { date: 'Week 2', profit: 87, bets: 8 },
          { date: 'Week 3', profit: 134, bets: 12 },
          { date: 'Week 4', profit: 187.50, bets: 15 },
        ]
      default:
        return [
          { date: 'Jan', profit: 45, bets: 5 },
          { date: 'Feb', profit: 87, bets: 8 },
          { date: 'Mar', profit: 134, bets: 12 },
          { date: 'Apr', profit: 187.50, bets: 15 },
        ]
    }
  }

  const data = getChartData()

  if (variant === 'bar') {
    return (
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis 
              dataKey="date" 
              fontSize={12}
              tick={{ fill: 'hsl(240, 10%, 30%)' }}
            />
            <YAxis 
              fontSize={12}
              tick={{ fill: 'hsl(240, 10%, 30%)' }}
            />
            <Bar 
              dataKey="bets" 
              fill="hsl(190, 80%, 50%)"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (variant === 'pie') {
    const pieData = [
      { name: 'Crypto', value: 12, color: 'hsl(25, 95%, 53%)' },
      { name: 'DeFi', value: 8, color: 'hsl(240, 80%, 50%)' },
      { name: 'Stocks', value: 3, color: 'hsl(120, 50%, 50%)' },
    ]

    return (
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  // Default line chart
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis 
            dataKey="date" 
            fontSize={12}
            tick={{ fill: 'hsl(240, 10%, 30%)' }}
          />
          <YAxis 
            fontSize={12}
            tick={{ fill: 'hsl(240, 10%, 30%)' }}
          />
          <Line 
            type="monotone" 
            dataKey="profit" 
            stroke="hsl(190, 80%, 50%)"
            strokeWidth={2}
            dot={{ fill: 'hsl(190, 80%, 50%)', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: 'hsl(240, 80%, 50%)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
