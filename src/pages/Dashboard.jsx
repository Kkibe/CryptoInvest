import React from 'react'
import './Dashboard.scss'

function Dashboard() {
    const assets = []
  return (
    <div id="dashboard-page" className="page-content">
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-header">
                    <div className="stat-title">Portfolio Value</div>
                    <div className="stat-icon"><i className="fas fa-wallet"></i></div>
                </div>
                <div className="stat-value">$42,689.55</div>
                <div className="stat-change positive"><i className="fas fa-arrow-up"></i> +12.4%</div>
            </div>
            <div className="stat-card">
                <div className="stat-header">
                    <div className="stat-title">Total Profit</div>
                    <div className="stat-icon"><i className="fas fa-chart-line"></i></div>
                </div>
                <div className="stat-value">$8,421.33</div>
                <div className="stat-change positive"><i className="fas fa-arrow-up"></i> +24.7%</div>
            </div>
            <div className="stat-card">
                <div className="stat-header">
                    <div className="stat-title">Available Balance</div>
                    <div className="stat-icon"><i className="fas fa-dollar-sign"></i></div>
                </div>
                <div className="stat-value">$5,320.00</div>
                <div className="stat-change"><i className="fas fa-sync-alt"></i> Updated now</div>
            </div>
        </div>

        <div className="section-title">Market Overview</div>
        <table className="crypto-table">
            <thead>
                <tr>
                    <th>Asset</th>
                    <th>Price</th>
                    <th>24h Change</th>
                    <th>Market Cap</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
        <div className="crypto-name">
            <div className="crypto-icon">B</div>
            Bitcoin (BTC)
        </div>
                    </td>
                    <td>$37,425.10</td>
                    <td className="positive">+2.48%</td>
                    <td>$729.4B</td>
                    <td><button className="btn btn-primary btn-sm">Trade</button></td>
                </tr>
                <tr>
                    <td>
        <div className="crypto-name">
            <div className="crypto-icon">E</div>
            Ethereum (ETH)
        </div>
                    </td>
                    <td>$2,045.30</td>
                    <td className="positive">+1.72%</td>
                    <td>$245.2B</td>
                    <td><button className="btn btn-primary btn-sm">Trade</button></td>
                </tr>
                <tr>
                    <td>
        <div className="crypto-name">
            <div className="crypto-icon">C</div>
            Cardano (ADA)
        </div>
                    </td>
                    <td>$0.38</td>
                    <td className="negative">-0.65%</td>
                    <td>$13.5B</td>
                    <td><button className="btn btn-primary btn-sm">Trade</button></td>
                </tr>
                <tr>
                    <td>
        <div className="crypto-name">
            <div className="crypto-icon">S</div>
            Solana (SOL)
        </div>
                    </td>
                    <td>$41.85</td>
                    <td className="positive">+5.32%</td>
                    <td>$17.2B</td>
                    <td><button className="btn btn-primary btn-sm">Trade</button></td>
                </tr>
            </tbody>
        </table>

        <div className="section-title">Your Assets</div>
        <table className="crypto-table">
            <thead>
                <tr>
                    <th>Asset</th>
                    <th>Holdings</th>
                    <th>Avg. Buy Price</th>
                    <th>Profit/Loss</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
        <div className="crypto-name">
            <div className="crypto-icon">B</div>
            Bitcoin (BTC)
        </div>
                    </td>
                    <td>0.25 BTC</td>
                    <td>$35,240.50</td>
                    <td className="positive">+$546.15</td>
                    <td><button className="btn btn-primary btn-sm">Manage</button></td>
                </tr>
                <tr>
                    <td>
        <div className="crypto-name">
            <div className="crypto-icon">E</div>
            Ethereum (ETH)
        </div>
                    </td>
                    <td>5.2 ETH</td>
                    <td>$1,890.25</td>
                    <td className="positive">+$806.26</td>
                    <td><button className="btn btn-primary btn-sm">Manage</button></td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default Dashboard