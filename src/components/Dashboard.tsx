import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wallet, TrendingUp, TrendingDown, Activity, BarChart3,
  ArrowUpRight, ArrowDownRight, Clock, DollarSign, Target, Percent
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import {
  portfolioStats, performanceData, marketData, activeTrades,
  recentActivity, allocationData
} from '../data/mockData';

export default function Dashboard() {
  const [timeframe, setTimeframe] = useState('1M');

  const statCards = [
    { label: 'Total Balance', value: `$${portfolioStats.totalBalance.toLocaleString()}`, change: `+${portfolioStats.profitPercentage}%`, icon: Wallet, positive: true },
    { label: 'Total Profit', value: `$${portfolioStats.totalProfit.toLocaleString()}`, change: '+$4,732 this month', icon: DollarSign, positive: true },
    { label: 'Win Rate', value: `${portfolioStats.winRate}%`, change: `${portfolioStats.totalTrades} trades`, icon: Target, positive: true },
    { label: 'Monthly Return', value: `${portfolioStats.monthlyReturn}%`, change: `Sharpe: ${portfolioStats.sharpeRatio}`, icon: Percent, positive: true },
  ];

  const timeframes = ['1W', '1M', '3M', '6M', '1Y', 'ALL'];

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-text-secondary">Real-time portfolio overview and trading analytics</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-text-muted">{stat.label}</span>
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-4.5 h-4.5 text-primary-light" />
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="flex items-center gap-1 text-sm text-success">
              <ArrowUpRight className="w-3.5 h-3.5" />
              {stat.change}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Performance Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-semibold text-white text-lg">Portfolio Performance</h3>
              <p className="text-sm text-text-muted">Balance growth over time</p>
            </div>
            <div className="flex gap-1 bg-dark-800 rounded-lg p-1">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    timeframe === tf
                      ? 'bg-primary text-white'
                      : 'text-text-muted hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1B2440" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
              <YAxis stroke="#64748B" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#151D33', border: '1px solid #243056', borderRadius: '8px', color: '#E2E8F0' }}
                formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Balance']}
              />
              <Area type="monotone" dataKey="balance" stroke="#3B82F6" strokeWidth={2} fill="url(#balanceGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Allocation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-5"
        >
          <h3 className="font-display font-semibold text-white text-lg mb-2">Asset Allocation</h3>
          <p className="text-sm text-text-muted mb-4">Portfolio distribution</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {allocationData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#151D33', border: '1px solid #243056', borderRadius: '8px', color: '#E2E8F0' }}
                formatter={(value: any) => [`${Number(value)}%`, 'Allocation']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {allocationData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-text-secondary">{item.name}</span>
                </div>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Monthly P&L */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-xl p-5"
        >
          <h3 className="font-display font-semibold text-white text-lg mb-2">Monthly P&L</h3>
          <p className="text-sm text-text-muted mb-4">Profit/loss by month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1B2440" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
              <YAxis stroke="#64748B" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}K`} />
              <Tooltip
                contentStyle={{ background: '#151D33', border: '1px solid #243056', borderRadius: '8px', color: '#E2E8F0' }}
                formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Profit']}
              />
              <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
                {performanceData.map((entry, index) => (
                  <Cell key={index} fill={entry.profit >= 0 ? '#10B981' : '#EF4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Active Trades */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="lg:col-span-2 glass-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-white text-lg">Active Trades</h3>
              <p className="text-sm text-text-muted">{activeTrades.length} open positions</p>
            </div>
            <Activity className="w-5 h-5 text-primary-light" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-text-muted border-b border-dark-600/50">
                  <th className="pb-3 font-medium">Pair</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Entry</th>
                  <th className="pb-3 font-medium">Current</th>
                  <th className="pb-3 font-medium">P&L</th>
                  <th className="pb-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {activeTrades.map((trade) => (
                  <tr key={trade.id} className="border-b border-dark-700/30 hover:bg-dark-700/30 transition-colors">
                    <td className="py-3 font-medium text-white">{trade.pair}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        trade.type === 'LONG' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'
                      }`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="py-3 text-text-secondary">${trade.entry.toLocaleString()}</td>
                    <td className="py-3 text-white">${trade.current.toLocaleString()}</td>
                    <td className={`py-3 font-medium flex items-center gap-1 ${trade.pnl >= 0 ? 'text-success' : 'text-danger'}`}>
                      {trade.pnl >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      {trade.pnl >= 0 ? '+' : ''}{trade.pnl}%
                    </td>
                    <td className="py-3 text-text-muted">{trade.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Market Data & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-white text-lg">Market Data</h3>
              <p className="text-sm text-text-muted">Live prices</p>
            </div>
            <BarChart3 className="w-5 h-5 text-primary-light" />
          </div>
          <div className="space-y-2">
            {marketData.slice(0, 6).map((coin, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-dark-700/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-dark-600 flex items-center justify-center text-xs font-bold text-primary-light">
                    {coin.symbol.split('/')[0].slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{coin.symbol}</div>
                    <div className="text-xs text-text-muted">Vol: {coin.volume}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-white">${coin.price.toLocaleString()}</div>
                  <div className={`text-xs flex items-center gap-0.5 justify-end ${coin.change >= 0 ? 'text-success' : 'text-danger'}`}>
                    {coin.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {coin.change >= 0 ? '+' : ''}{coin.change}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-white text-lg">Recent Activity</h3>
              <p className="text-sm text-text-muted">Latest bot actions</p>
            </div>
            <Clock className="w-5 h-5 text-primary-light" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-dark-800/50 border border-dark-600/30">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.profit > 0 ? 'bg-success' : item.profit < 0 ? 'bg-danger' : 'bg-primary'
                  }`} />
                  <div>
                    <div className="text-sm font-medium text-white">{item.action}</div>
                    <div className="text-xs text-text-muted">{item.pair} · {item.time}</div>
                  </div>
                </div>
                {item.profit !== 0 && (
                  <span className={`text-sm font-medium ${item.profit > 0 ? 'text-success' : 'text-danger'}`}>
                    {item.profit > 0 ? '+' : ''}${item.profit.toFixed(2)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
