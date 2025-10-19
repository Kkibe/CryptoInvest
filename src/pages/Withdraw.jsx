import React from 'react'

function Withdraw() {
  return (
    <div id="withdraw-page" className="page-content">
        <div className="tabs">
            <div className="tab active">Bank Account</div>
            <div className="tab">Crypto Wallet</div>
        </div>

        <div className="form-card">
            <h2 className="form-title">Withdraw Funds</h2>
            <div className="form-group">
                <label className="form-label" for="withdraw-method">Withdrawal Method</label>
                <select id="withdraw-method" className="form-input">
                    <option>Bank Transfer (USD)</option>
                    <option>Bitcoin Wallet</option>
                    <option>Ethereum Wallet</option>
                </select>
            </div>
            <div className="form-group">
                <label className="form-label" for="withdraw-amount">Amount (USD)</label>
                <input type="number" id="withdraw-amount" className="form-input" placeholder="100.00"/>
            </div>
            <div className="form-group">
                <label className="form-label" for="wallet-address">Wallet Address</label>
                <input type="text" id="wallet-address" className="form-input" placeholder="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"/>
            </div>
            <button className="btn btn-primary">Request Withdrawal</button>
        </div>
    </div>
  )
}

export default Withdraw