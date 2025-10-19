import React from 'react'

function History() {
  return (
    <div id="history-page" className="page-content">
        <div className="section-title">Transaction History</div>
        <table className="crypto-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Asset</th>
                    <th>Amount</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Oct 28, 2023</td>
                    <td>Buy</td>
                    <td>BTC</td>
                    <td>0.25 BTC</td>
                    <td className="positive">Completed</td>
                </tr>
                <tr>
                    <td>Oct 25, 2023</td>
                    <td>Sell</td>
                    <td>ETH</td>
                    <td>2.5 ETH</td>
                    <td className="positive">Completed</td>
                </tr>
                <tr>
                    <td>Oct 22, 2023</td>
                    <td>Deposit</td>
                    <td>USD</td>
                    <td>$5,000.00</td>
                    <td className="positive">Completed</td>
                </tr>
                <tr>
                    <td>Oct 18, 2023</td>
                    <td>Withdrawal</td>
                    <td>USD</td>
                    <td>$2,000.00</td>
                    <td className="positive">Completed</td>
                </tr>
                <tr>
                    <td>Oct 15, 2023</td>
                    <td>Buy</td>
                    <td>SOL</td>
                    <td>15 SOL</td>
                    <td className="positive">Completed</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default History