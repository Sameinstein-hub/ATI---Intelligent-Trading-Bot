import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play, Pause, Settings, TrendingUp, AlertTriangle,
  Shield, Zap, BarChart3, ChevronRight, Plus
} from 'lucide-react';
import { botStrategies } from '../data/mockData';

export default function StrategiesPage() {
  const [strategies, setStrategies] = useState(botStrategies);

  const toggleStrategy = (id: number) => {
    setStrategies(prev =>
      prev.map(s =>
        s.id === id
          ? { ...s, status: s.status === 'active' ? 'paused' : 'active' }
          : s
      )
    );
  };

  const getRiskColor = (risk: string) => {
    if (risk === 'Low') return 'text-success bg-success/10';
    if (risk === 'Medium') return 'text-warning bg-warning/10';
    return 'text-danger bg-danger/10';
  };

  const getRiskIcon = (risk: string) => {
    if (risk === 'Low') return <Shield className="w-3.5 h-3.5" />;
    if (risk === 'Medium') return <Zap className="w-3.5 h-3.5" />;
    return <AlertTriangle className="w-3.5 h-3.5" />;
  };

  const totalProfit = strategies.reduce((acc, s) => acc + s.profit, 0);
  const activeCount = strategies.filter(s => s.status === 'active').length;
  const avgWinRate = strategies.reduce((acc, s) => acc + s.winRate, 0) / strategies.length;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4"
      >
        <div>
          <h1 className="font-display text-3xl font-bold text-white mb-2">Bot Strategies</h1>
          <p className="text-text-secondary">Manage and monitor your automated trading strategies</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          New Strategy
        </button>
      </motion.div>

      {/* Strategy Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="text-sm text-text-muted mb-1">Total Strategies</div>
          <div className="text-2xl font-bold text-white">{strategies.length}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="text-sm text-text-muted mb-1">Active</div>
          <div className="text-2xl font-bold text-success">{activeCount}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="text-sm text-text-muted mb-1">Avg Win Rate</div>
          <div className="text-2xl font-bold text-primary-light">{avgWinRate.toFixed(1)}%</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="text-sm text-text-muted mb-1">Total Profit</div>
          <div className="text-2xl font-bold text-success">${totalProfit.toLocaleString()}</div>
        </motion.div>
      </div>

      {/* Strategy Cards */}
      <div className="space-y-4">
        {strategies.map((strategy, i) => (
          <motion.div
            key={strategy.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
              {/* Strategy Name & Status */}
              <div className="flex items-center gap-4 lg:w-64 shrink-0">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  strategy.status === 'active'
                    ? 'bg-gradient-to-br from-primary/20 to-accent/20'
                    : 'bg-dark-700'
                }`}>
                  <BarChart3 className={`w-6 h-6 ${
                    strategy.status === 'active' ? 'text-primary-light' : 'text-text-muted'
                  }`} />
                </div>
                <div>
                  <div className="font-display font-semibold text-white text-lg">{strategy.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className={`w-2 h-2 rounded-full ${
                      strategy.status === 'active' ? 'bg-success animate-pulse' : 'bg-text-muted'
                    }`} />
                    <span className={`text-xs font-medium capitalize ${
                      strategy.status === 'active' ? 'text-success' : 'text-text-muted'
                    }`}>
                      {strategy.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <div className="text-xs text-text-muted mb-1">Win Rate</div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">{strategy.winRate}%</span>
                    <div className="flex-1 h-1.5 bg-dark-600 rounded-full overflow-hidden max-w-[60px]">
                      <div
                        className="h-full bg-success rounded-full"
                        style={{ width: `${strategy.winRate}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Total Trades</div>
                  <div className="text-lg font-bold text-white">{strategy.trades.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Profit</div>
                  <div className="text-lg font-bold text-success flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    ${strategy.profit.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Risk Level</div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${getRiskColor(strategy.risk)}`}>
                    {getRiskIcon(strategy.risk)}
                    {strategy.risk}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleStrategy(strategy.id)}
                  className={`p-2.5 rounded-lg transition-all ${
                    strategy.status === 'active'
                      ? 'bg-warning/10 text-warning hover:bg-warning/20'
                      : 'bg-success/10 text-success hover:bg-success/20'
                  }`}
                  title={strategy.status === 'active' ? 'Pause' : 'Resume'}
                >
                  {strategy.status === 'active' ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
                <button className="p-2.5 rounded-lg bg-dark-700 text-text-secondary hover:bg-dark-600 hover:text-white transition-all">
                  <Settings className="w-4 h-4" />
                </button>
                <button className="p-2.5 rounded-lg bg-dark-700 text-text-secondary hover:bg-dark-600 hover:text-white transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            {strategy.status === 'active' && (
              <div className="mt-4 pt-4 border-t border-dark-600/30">
                <div className="flex items-center justify-between text-xs text-text-muted mb-2">
                  <span>Strategy utilization</span>
                  <span className="text-primary-light">{Math.round(strategy.winRate * 1.1)}%</span>
                </div>
                <div className="h-1 bg-dark-600 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(strategy.winRate * 1.1, 100)}%` }}
                    transition={{ duration: 1.2, delay: 0.8 + i * 0.1 }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Strategy Builder CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="mt-10 glass-card rounded-xl p-8 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5" />
        <div className="relative">
          <h3 className="font-display text-2xl font-bold text-white mb-3">
            Build Your Own Strategy
          </h3>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            Use our visual strategy builder to create custom trading algorithms without writing any code.
          </p>
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Open Strategy Builder
          </button>
        </div>
      </motion.div>
    </div>
  );
}
