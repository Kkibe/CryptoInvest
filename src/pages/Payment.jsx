import React from 'react'

function Payment() {
  return (
    <div id="payment-page" className="page-content">
        <div className="tabs">
            <div className="tab active">Credit Card</div>
            <div className="tab">Bank Transfer</div>
            <div className="tab">Crypto Deposit</div>
        </div>

        <div className="form-card">
            <h2 className="form-title">Add Funds</h2>
            <div className="form-group">
                <label className="form-label" for="card-number">Card Number</label>
                <input type="text" id="card-number" className="form-input" placeholder="1234 5678 9012 3456"/>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div className="form-group">
                    <label className="form-label" for="expiry-date">Expiry Date</label>
                    <input type="text" id="expiry-date" className="form-input" placeholder="MM/YY"/>
                </div>
                <div className="form-group">
                    <label className="form-label" for="cvv">CVV</label>
                    <input type="text" id="cvv" className="form-input" placeholder="123"/>
                </div>
            </div>
            <div className="form-group">
                <label className="form-label" for="amount">Amount (USD)</label>
                <input type="number" id="amount" className="form-input" placeholder="100.00"/>
            </div>
            <button className="btn btn-primary">Deposit Funds</button>
        </div>
    </div>
  )
}

export default Payment