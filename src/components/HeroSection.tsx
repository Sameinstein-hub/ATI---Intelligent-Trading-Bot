import { motion } from 'framer-motion';
import { Bot, TrendingUp, Shield, Zap, ArrowRight, BarChart3, Brain, Lock } from 'lucide-react';

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

export default function HeroSection({ setCurrentPage }: HeroProps) {
  const features = [
    { icon: Brain, title: 'AI-Powered Analysis', desc: 'Advanced machine learning models analyze market patterns in real-time' },
    { icon: Zap, title: 'Lightning Fast Execution', desc: 'Sub-millisecond trade execution across multiple exchanges' },
    { icon: Shield, title: 'Risk Management', desc: 'Automated stop-loss, take-profit, and portfolio rebalancing' },
    { icon: BarChart3, title: 'Advanced Analytics', desc: 'Comprehensive performance tracking with detailed reports' },
    { icon: TrendingUp, title: 'Multi-Strategy', desc: 'Run multiple strategies simultaneously for diversified returns' },
    { icon: Lock, title: 'Secure & Reliable', desc: 'Bank-grade encryption with 99.99% uptime guarantee' },
  ];

  const stats = [
    { value: '$2.4B+', label: 'Trading Volume' },
    { value: '73.4%', label: 'Avg Win Rate' },
    { value: '150K+', label: 'Active Users' },
    { value: '24/7', label: 'Bot Uptime' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary-light">AI Trading Engine v3.0 — Now Live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Trade Smarter with{' '}
            <span className="gradient-text">AI-Powered</span>{' '}
            Algorithms
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10"
          >
            Our advanced trading bot uses cutting-edge machine learning to analyze markets,
            identify opportunities, and execute trades automatically — 24 hours a day, 7 days a week.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="group px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center gap-2"
            >
              Start Trading
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setCurrentPage('strategies')}
              className="px-8 py-3.5 rounded-xl border border-dark-500 text-text-primary font-semibold text-lg hover:bg-dark-700 transition-all duration-300"
            >
              View Strategies
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-24"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-display font-bold text-white">{stat.value}</div>
                <div className="text-sm text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="relative max-w-5xl mx-auto mb-24"
        >
          <div className="glass-card rounded-2xl p-6 border border-dark-500/50">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-danger/80" />
              <div className="w-3 h-3 rounded-full bg-warning/80" />
              <div className="w-3 h-3 rounded-full bg-success/80" />
              <span className="ml-3 text-xs text-text-muted">AlgoTrade AI — Live Dashboard</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-dark-800 rounded-xl p-4 border border-dark-600/50">
                <div className="text-xs text-text-muted mb-1">Portfolio Value</div>
                <div className="text-2xl font-bold text-white">$147,832.56</div>
                <div className="text-sm text-success mt-1">+18.87% all time</div>
                <div className="mt-3 h-12 flex items-end gap-0.5">
                  {[35, 42, 38, 55, 48, 62, 58, 72, 65, 78, 82, 88, 75, 92, 85, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-primary/40 to-primary rounded-t" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="bg-dark-800 rounded-xl p-4 border border-dark-600/50">
                <div className="text-xs text-text-muted mb-1">Active Signals</div>
                <div className="space-y-2 mt-2">
                  {[
                    { pair: 'BTC/USD', signal: 'BUY', conf: 87 },
                    { pair: 'SOL/USD', signal: 'BUY', conf: 91 },
                    { pair: 'ETH/USD', signal: 'SELL', conf: 72 },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-text-primary font-medium">{s.pair}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${s.signal === 'BUY' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                        {s.signal}
                      </span>
                      <span className="text-text-muted">{s.conf}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-dark-800 rounded-xl p-4 border border-dark-600/50">
                <div className="text-xs text-text-muted mb-1">Bot Performance</div>
                <div className="space-y-3 mt-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-text-secondary">Win Rate</span>
                      <span className="text-success">73.4%</span>
                    </div>
                    <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: '73.4%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-text-secondary">Sharpe Ratio</span>
                      <span className="text-primary-light">2.34</span>
                    </div>
                    <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-text-secondary">Monthly Return</span>
                      <span className="text-accent">8.2%</span>
                    </div>
                    <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full" style={{ width: '82%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl blur-xl -z-10" />
        </motion.div>

        {/* Features Grid */}
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose AlgoTrade AI?
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Built by quants, for everyone. Our platform combines institutional-grade technology
              with an intuitive interface.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                className="glass-card rounded-xl p-6 hover:bg-dark-700/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <feature.icon className="w-6 h-6 text-primary-light" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="max-w-4xl mx-auto mt-24 text-center"
        >
          <div className="glass-card rounded-2xl p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Ready to Automate Your Trading?
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              Join thousands of traders who are already using AlgoTrade AI to maximize their returns with minimal effort.
            </p>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="group px-10 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-dark-600/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-white">AlgoTrade AI</span>
            </div>
            <p className="text-sm text-text-muted">
              © 2025 AlgoTrade AI. All rights reserved. Not financial advice.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
