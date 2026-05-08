export const portfolioStats = {
  totalBalance: 147832.56,
  totalProfit: 23456.78,
  profitPercentage: 18.87,
  activeTrades: 12,
  winRate: 73.4,
  totalTrades: 1847,
  monthlyReturn: 8.2,
  sharpeRatio: 2.34,
};

export const performanceData = [
  { month: 'Jul', profit: 3200, balance: 124000 },
  { month: 'Aug', profit: 4100, balance: 128100 },
  { month: 'Sep', profit: -1200, balance: 126900 },
  { month: 'Oct', profit: 5300, balance: 132200 },
  { month: 'Nov', profit: 3800, balance: 136000 },
  { month: 'Dec', profit: 4200, balance: 140200 },
  { month: 'Jan', profit: 2900, balance: 143100 },
  { month: 'Feb', profit: 4732, balance: 147832 },
];

export const marketData = [
  { symbol: 'BTC/USD', price: 67432.18, change: 2.34, volume: '24.5B', high: 68100, low: 65800 },
  { symbol: 'ETH/USD', price: 3542.67, change: -1.12, volume: '12.8B', high: 3620, low: 3480 },
  { symbol: 'SOL/USD', price: 178.34, change: 5.67, volume: '3.2B', high: 182, low: 168 },
  { symbol: 'XRP/USD', price: 0.6234, change: 0.89, volume: '1.8B', high: 0.64, low: 0.61 },
  { symbol: 'ADA/USD', price: 0.4521, change: -2.45, volume: '890M', high: 0.47, low: 0.44 },
  { symbol: 'AVAX/USD', price: 38.92, change: 3.21, volume: '1.1B', high: 40.5, low: 37.2 },
  { symbol: 'DOT/USD', price: 7.83, change: 1.56, volume: '520M', high: 8.1, low: 7.6 },
  { symbol: 'LINK/USD', price: 15.67, change: 4.23, volume: '780M', high: 16.2, low: 14.9 },
];

export const activeTrades = [
  { id: 1, pair: 'BTC/USD', type: 'LONG', entry: 65200, current: 67432, pnl: 3.42, size: 0.5, time: '2h ago' },
  { id: 2, pair: 'ETH/USD', type: 'SHORT', entry: 3600, current: 3542, pnl: 1.61, size: 5, time: '4h ago' },
  { id: 3, pair: 'SOL/USD', type: 'LONG', entry: 165, current: 178.34, pnl: 8.08, size: 50, time: '1d ago' },
  { id: 4, pair: 'AVAX/USD', type: 'LONG', entry: 36.5, current: 38.92, pnl: 6.63, size: 200, time: '6h ago' },
  { id: 5, pair: 'LINK/USD', type: 'LONG', entry: 14.8, current: 15.67, pnl: 5.88, size: 300, time: '12h ago' },
];

export const tradingSignals = [
  { id: 1, pair: 'BTC/USD', signal: 'BUY', confidence: 87, strategy: 'Momentum + RSI', timeframe: '4H', price: 67200 },
  { id: 2, pair: 'ETH/USD', signal: 'SELL', confidence: 72, strategy: 'Mean Reversion', timeframe: '1H', price: 3560 },
  { id: 3, pair: 'SOL/USD', signal: 'BUY', confidence: 91, strategy: 'Breakout Detection', timeframe: '1D', price: 175 },
  { id: 4, pair: 'XRP/USD', signal: 'HOLD', confidence: 54, strategy: 'Trend Following', timeframe: '4H', price: 0.62 },
  { id: 5, pair: 'AVAX/USD', signal: 'BUY', confidence: 78, strategy: 'Volume Analysis', timeframe: '1H', price: 38.5 },
];

export const recentActivity = [
  { id: 1, action: 'Closed Long', pair: 'DOT/USD', profit: 234.56, time: '10 min ago' },
  { id: 2, action: 'Opened Short', pair: 'ADA/USD', profit: 0, time: '25 min ago' },
  { id: 3, action: 'Closed Short', pair: 'ETH/USD', profit: 1120.80, time: '1 hr ago' },
  { id: 4, action: 'Stop Loss Hit', pair: 'XRP/USD', profit: -89.30, time: '2 hr ago' },
  { id: 5, action: 'Take Profit', pair: 'BTC/USD', profit: 2450.00, time: '3 hr ago' },
  { id: 6, action: 'Opened Long', pair: 'SOL/USD', profit: 0, time: '4 hr ago' },
];

export const botStrategies = [
  { id: 1, name: 'Momentum Alpha', status: 'active', winRate: 76.2, trades: 342, profit: 12340, risk: 'Medium' },
  { id: 2, name: 'Mean Revert Pro', status: 'active', winRate: 68.5, trades: 567, profit: 8920, risk: 'Low' },
  { id: 3, name: 'Breakout Hunter', status: 'paused', winRate: 71.8, trades: 189, profit: 5670, risk: 'High' },
  { id: 4, name: 'Scalp Master', status: 'active', winRate: 82.1, trades: 1204, profit: 15430, risk: 'Medium' },
  { id: 5, name: 'Trend Surfer', status: 'active', winRate: 65.3, trades: 423, profit: 7890, risk: 'Low' },
];

export const allocationData = [
  { name: 'BTC', value: 35, color: '#F7931A' },
  { name: 'ETH', value: 25, color: '#627EEA' },
  { name: 'SOL', value: 15, color: '#9945FF' },
  { name: 'Others', value: 15, color: '#3B82F6' },
  { name: 'USDT', value: 10, color: '#26A17B' },
];

export const miniChartData = [
  { t: 1, v: 42 }, { t: 2, v: 45 }, { t: 3, v: 43 }, { t: 4, v: 48 },
  { t: 5, v: 46 }, { t: 6, v: 50 }, { t: 7, v: 52 }, { t: 8, v: 49 },
  { t: 9, v: 55 }, { t: 10, v: 58 }, { t: 11, v: 56 }, { t: 12, v: 60 },
];
