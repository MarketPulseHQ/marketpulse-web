export interface MarketIndex {
    symbol: string;
    name: string;
    value: number;
    change: number;
    changePercent: number;
}

export interface WatchlistItem {
    symbol: string;
    name: string;
    price: number;
    changePercent: number;
    volume: string;
}

export interface PerformancePoint {
    time: string;
    nifty: number;
    sensex: number;
    sp500: number;
}

export const marketIndices: MarketIndex[] = [
    {
        symbol: "NIFTY 50",
        name: "NSE · India",
        value: 24582.35,
        change: 184.2,
        changePercent: 0.75,
    },
    {
        symbol: "SENSEX",
        name: "BSE · India",
        value: 80684.45,
        change: 426.8,
        changePercent: 0.53,
    },
    {
        symbol: "S&P 500",
        name: "NYSE · United States",
        value: 5842.47,
        change: 31.24,
        changePercent: 0.54,
    },
    {
        symbol: "NASDAQ",
        name: "NASDAQ · United States",
        value: 18421.36,
        change: -42.18,
        changePercent: -0.23,
    },
];

export const performanceData: PerformancePoint[] = [
    { time: "09:15", nifty: 24280, sensex: 79750, sp500: 5760 },
    { time: "10:00", nifty: 24340, sensex: 79920, sp500: 5775 },
    { time: "11:00", nifty: 24310, sensex: 79880, sp500: 5768 },
    { time: "12:00", nifty: 24420, sensex: 80150, sp500: 5790 },
    { time: "13:00", nifty: 24380, sensex: 80080, sp500: 5782 },
    { time: "14:00", nifty: 24510, sensex: 80390, sp500: 5810 },
    { time: "15:00", nifty: 24582, sensex: 80684, sp500: 5842 },
];

export const watchlist: WatchlistItem[] = [
    {
        symbol: "RELIANCE",
        name: "Reliance Industries",
        price: 1462.8,
        changePercent: 1.24,
        volume: "4.82M",
    },
    {
        symbol: "TCS",
        name: "Tata Consultancy Services",
        price: 3248.6,
        changePercent: 0.68,
        volume: "1.24M",
    },
    {
        symbol: "INFY",
        name: "Infosys Limited",
        price: 1584.35,
        changePercent: -0.42,
        volume: "2.76M",
    },
    {
        symbol: "HDFCBANK",
        name: "HDFC Bank",
        price: 963.45,
        changePercent: 0.91,
        volume: "3.18M",
    },
    {
        symbol: "ICICIBANK",
        name: "ICICI Bank",
        price: 1284.7,
        changePercent: -0.18,
        volume: "1.95M",
    },
];