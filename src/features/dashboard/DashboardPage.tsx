import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    Clock3,
    TrendingUp,
} from "lucide-react";

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import {
    marketIndices,
    performanceData,
    watchlist,
} from "./dashboard.data";

function formatNumber(value: number, decimals = 2) {
    return value.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
}

function DashboardPage() {
    return (
        <section className="dashboard-page">
            <header className="dashboard-header">
                <div>
                    <p className="eyebrow">MARKET OVERVIEW</p>

                    <h1>Dashboard</h1>

                    <p className="dashboard-description">
                        Your financial world, in one place.
                    </p>
                </div>

                <div className="dashboard-header-meta">
                    <span className="demo-badge">DEMO DATA</span>
                    <span className="market-status">
                        <span className="status-dot" />
                        Sample data
                    </span>
                </div>
            </header>

            <section
                className="market-grid"
                aria-label="Market index overview"
            >
                {marketIndices.map((market) => {
                    const positive = market.change >= 0;

                    const ChangeIcon = positive
                        ? ArrowUpRight
                        : ArrowDownRight;

                    return (
                        <article
                            className="market-card"
                            key={market.symbol}
                        >
                            <div className="market-card-top">
                                <div>
                                    <p className="market-symbol">
                                        {market.symbol}
                                    </p>

                                    <p className="market-name">
                                        {market.name}
                                    </p>
                                </div>

                                <span
                                    className={`market-icon ${
                                        positive ? "positive" : "negative"
                                    }`}
                                >
                                    <Activity size={19} />
                                </span>
                            </div>

                            <div className="market-card-bottom">
                                <h2>
                                    {formatNumber(market.value)}
                                </h2>

                                <span
                                    className={`market-change ${
                                        positive ? "positive" : "negative"
                                    }`}
                                >
                                    <ChangeIcon size={15} />

                                    {positive ? "+" : ""}
                                    {market.changePercent.toFixed(2)}%
                                </span>
                            </div>

                            <p className="market-points">
                                {positive ? "+" : ""}
                                {formatNumber(market.change)} points
                                <span> · Illustrative</span>
                            </p>
                        </article>
                    );
                })}
            </section>

            <section className="dashboard-main-grid">
                <article className="panel performance-panel">
                    <div className="panel-header">
                        <div>
                            <p className="panel-eyebrow">
                                MARKET ACTIVITY
                            </p>

                            <h2>Market performance</h2>

                            <p className="panel-description">
                                Illustrative index movements throughout
                                a sample trading session.
                            </p>
                        </div>

                        <span className="panel-icon">
                            <TrendingUp size={19} />
                        </span>
                    </div>

                    <div className="chart-legend">
                        <span>
                            <i className="legend-dot nifty-dot" />
                            NIFTY 50
                        </span>

                        <span>
                            <i className="legend-dot sensex-dot" />
                            SENSEX
                        </span>

                        <span>
                            <i className="legend-dot sp500-dot" />
                            S&P 500
                        </span>
                    </div>

                    <div className="performance-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={performanceData}
                                margin={{
                                    top: 10,
                                    right: 8,
                                    left: -16,
                                    bottom: 0,
                                }}
                            >
                                <defs>
                                    <linearGradient
                                        id="niftyGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#60a5fa"
                                            stopOpacity={0.25}
                                        />

                                        <stop
                                            offset="95%"
                                            stopColor="#60a5fa"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    stroke="rgba(148,163,184,0.12)"
                                    strokeDasharray="4 4"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="time"
                                    tick={{
                                        fill: "#94a3b8",
                                        fontSize: 11,
                                    }}
                                    axisLine={false}
                                    tickLine={false}
                                    tickMargin={12}
                                />

                                <YAxis
                                    domain={["dataMin - 100", "dataMax + 100"]}
                                    tick={{
                                        fill: "#94a3b8",
                                        fontSize: 10,
                                    }}
                                    axisLine={false}
                                    tickLine={false}
                                    tickMargin={8}
                                />

                                <Tooltip
                                    contentStyle={{
                                        background: "#111827",
                                        border: "1px solid #334155",
                                        borderRadius: 10,
                                        color: "#f8fafc",
                                    }}
                                    labelStyle={{
                                        color: "#94a3b8",
                                        marginBottom: 6,
                                    }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="nifty"
                                    name="NIFTY 50"
                                    stroke="#60a5fa"
                                    strokeWidth={2.5}
                                    fill="url(#niftyGradient)"
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="sensex"
                                    name="SENSEX"
                                    stroke="#34d399"
                                    strokeWidth={2}
                                    fill="transparent"
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="sp500"
                                    name="S&P 500"
                                    stroke="#c084fc"
                                    strokeWidth={2}
                                    fill="transparent"
                                    dot={false}
                                    activeDot={{ r: 4 }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <p className="chart-disclaimer">
                        Sample values only. Indices have different scales;
                        this chart is illustrative, not a direct comparison
                        of percentage returns.
                    </p>
                </article>

                <article className="panel snapshot-panel">
                    <div className="panel-header">
                        <div>
                            <p className="panel-eyebrow">
                                QUICK INSIGHTS
                            </p>

                            <h2>Market snapshot</h2>
                        </div>

                        <span className="panel-icon">
                            <BarChart3 size={19} />
                        </span>
                    </div>

                    <div className="snapshot-summary">
                        <span className="snapshot-label">
                            Positive indices
                        </span>

                        <strong>
                            {marketIndices.filter(
                                (market) => market.change >= 0,
                            ).length}
                            <span> / {marketIndices.length}</span>
                        </strong>

                        <div className="snapshot-bar">
                            <span
                                style={{
                                    width: `${
                                        (marketIndices.filter(
                                            (market) =>
                                                market.change >= 0,
                                        ).length /
                                            marketIndices.length) *
                                        100
                                    }%`,
                                }}
                            />
                        </div>
                    </div>

                    <div className="snapshot-list">
                        {marketIndices.map((market) => {
                            const positive = market.change >= 0;

                            return (
                                <div
                                    className="snapshot-row"
                                    key={market.symbol}
                                >
                                    <div>
                                        <span className="snapshot-symbol">
                                            {market.symbol}
                                        </span>

                                        <span className="snapshot-name">
                                            {market.name}
                                        </span>
                                    </div>

                                    <span
                                        className={`snapshot-change ${
                                            positive
                                                ? "positive"
                                                : "negative"
                                        }`}
                                    >
                                        {positive ? "+" : ""}
                                        {market.changePercent.toFixed(2)}%
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="snapshot-footer">
                        <Clock3 size={15} />
                        <span>Illustrative data · Not live</span>
                    </div>
                </article>
            </section>

            <section className="panel watchlist-panel">
                <div className="panel-header watchlist-header">
                    <div>
                        <p className="panel-eyebrow">
                            YOUR TRACKED ASSETS
                        </p>

                        <h2>Watchlist</h2>

                        <p className="panel-description">
                            Follow selected stocks in one place.
                        </p>
                    </div>

                    <span className="watchlist-count">
                        {watchlist.length} assets
                    </span>
                </div>

                <div className="watchlist-table-wrapper">
                    <table className="watchlist-table">
                        <thead>
                            <tr>
                                <th>Asset</th>
                                <th>Price (INR)</th>
                                <th>Change</th>
                                <th>Volume</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {watchlist.map((stock) => {
                                const positive =
                                    stock.changePercent >= 0;

                                return (
                                    <tr key={stock.symbol}>
                                        <td>
                                            <div className="asset-cell">
                                                <span className="asset-avatar">
                                                    {stock.symbol.slice(0, 2)}
                                                </span>

                                                <span className="asset-details">
                                                    <strong>
                                                        {stock.symbol}
                                                    </strong>

                                                    <span>
                                                        {stock.name}
                                                    </span>
                                                </span>
                                            </div>
                                        </td>

                                        <td className="price-cell">
                                            ₹{formatNumber(stock.price)}
                                        </td>

                                        <td>
                                            <span
                                                className={`table-change ${
                                                    positive
                                                        ? "positive"
                                                        : "negative"
                                                }`}
                                            >
                                                {positive ? "+" : ""}
                                                {stock.changePercent.toFixed(
                                                    2,
                                                )}
                                                %
                                            </span>
                                        </td>

                                        <td className="volume-cell">
                                            {stock.volume}
                                        </td>

                                        <td>
                                            <span className="sample-status">
                                                <span />
                                                Demo
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <div className="watchlist-footer">
                    <span>
                        <Clock3 size={14} />
                        All prices and volumes are simulated.
                    </span>
                </div>
            </section>
        </section>
    );
}

export default DashboardPage;