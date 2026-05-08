import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Signal, ArrowUpRight, ArrowDownRight, Minus, Filter,
  TrendingUp, TrendingDown, AlertCircle
} from 'lucide-react';
import { tradingSignals, marketData } from '../data/mockData';

export default function SignalsPage() {
  const [filter, setFilter] = useState<'ALL' | 'BUY' | 'SELL' | 'HOLD'>('ALL');

  const filteredSignals = filter === 'ALL'
    ? tradingSignals
    : tradingSignals.filter(s => s.signal === filter);

  const getSignalIcon = (signal: string) => {
    if (signal === 'BUY') return <ArrowUpRight className="w-4 h-4" />;
    if (signal === 'SELL') return <ArrowDownRight className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getSignalColor = (signal: string) => {
    if (signal === 'BUY') return 'text-success bg-success/10 border-success/20';
    if (signal === 'SELL') return 'text-danger bg-danger/10 border-danger/20';
    return 'text-warning bg-warning/10 border-warning/20';
  };

  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return 'text-success';
    if (conf >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getConfidenceBarColor = (conf: number) => {
    if (conf >= 80) return 'bg-success';
    if (conf >= 60) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl font-bold text-white mb-2">Trading Signals</h1>
        <p className="text-text-secondary">AI-generated trading signals with confidence scores</p>
      </motion.div>

      {/* Signal Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-5 border-l-4 border-l-success"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {tradingSignals.filter(s => s.signal === 'BUY').length}
              </div>
              <div className="text-sm text-text-muted">Buy Signals</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-5 border-l-4 border-l-danger"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-danger/10 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-danger" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {tradingSignals.filter(s => s.signal === 'SELL').length}
              </div>
              <div className="text-sm text-text-muted">Sell Signals</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-xl p-5 border-l-4 border-l-warning"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-warning" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {tradingSignals.filter(s => s.signal === 'HOLD').length}
              </div>
              <div className="text-sm text-text-muted">Hold / Neutral</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filter Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center gap-3 mb-6"
      >
        <Filter className="w-4 h-4 text-text-muted" />
        <span className="text-sm text-text-muted">Filter:</span>
        {(['ALL', 'BUY', 'SELL', 'HOLD'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-dark-700 text-text-secondary hover:bg-dark-600'
            }`}
          >
            {f}
          </button>
        ))}
      </motion.div>

      {/* Signals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {filteredSignals.map((signal, i) => (
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="glass-card rounded-xl p-5 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-dark-600 flex items-center justify-center text-xs font-bold text-primary-light">
                  {signal.pair.split('/')[0].slice(0, 2)}
                </div>
                <div>
                  <div className="font-medium text-white">{signal.pair}</div>
                  <div className="text-xs text-text-muted">{signal.timeframe} timeframe</div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${getSignalColor(signal.signal)}`}>
                {getSignalIcon(signal.signal)}
                {signal.signal}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Entry Price</span>
                <span className="text-white font-medium">${signal.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Strategy</span>
                <span className="text-text-secondary">{signal.strategy}</span>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-text-muted">Confidence</span>
                  <span className={`font-bold ${getConfidenceColor(signal.confidence)}`}>{signal.confidence}%</span>
                </div>
                <div className="h-2 bg-dark-600 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${signal.confidence}%` }}
                    transition={{ duration: 1, delay: 0.8 + i * 0.1 }}
                    className={`h-full rounded-full ${getConfidenceBarColor(signal.confidence)}`}
                  />
                </div>
              </div>
            </div>

            <button className="w-full mt-4 py-2 rounded-lg bg-dark-700 text-sm font-medium text-text-secondary hover:bg-dark-600 hover:text-white transition-all">
              View Analysis →
            </button>
          </motion.div>
        ))}
      </div>

      {/* Live Market Ticker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass-card rounded-xl p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <Signal className="w-5 h-5 text-primary-light" />
          <h3 className="font-display font-semibold text-white text-lg">Live Market Ticker</h3>
          <div className="flex items-center gap-1 ml-auto">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-success">Live</span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {marketData.map((coin, i) => (
            <div key={i} className="bg-dark-800 rounded-lg p-3 hover:bg-dark-700 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-text-secondary">{coin.symbol}</span>
                {coin.change >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5 text-success" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-danger" />
                )}
              </div>
              <div className="text-sm font-bold text-white">${coin.price.toLocaleString()}</div>
              <div className={`text-xs mt-0.5 ${coin.change >= 0 ? 'text-success' : 'text-danger'}`}>
                {coin.change >= 0 ? '+' : ''}{coin.change}%
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
