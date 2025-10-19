import React from 'react'

function Profile() {
  return (
    <div id="profile-page" className="page-content">
        <div className="form-card">
            <h2 className="form-title">Profile Settings</h2>
            <div className="form-group">
                <label className="form-label" for="profile-name">Full Name</label>
                <input type="text" id="profile-name" className="form-input" value="John Doe"/>
            </div>
            <div className="form-group">
                <label className="form-label" for="profile-email">Email Address</label>
                <input type="email" id="profile-email" className="form-input" value="john.doe@example.com"/>
            </div>
            <div className="form-group">
                <label className="form-label" for="profile-phone">Phone Number</label>
                <input type="tel" id="profile-phone" className="form-input" value="+1 (234) 567-8900"/>
            </div>
            <div className="form-group">
                <label className="form-label" for="profile-currency">Preferred Currency</label>
                <select id="profile-currency" className="form-input">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>BTC (₿)</option>
                </select>
            </div>
            <button className="btn btn-primary">Save Changes</button>
        </div>

        <div className="divider"></div>

        <div className="form-card">
            <h2 className="form-title">Security Settings</h2>
            <div className="form-group">
                <label className="form-label" for="current-password">Current Password</label>
                <input type="password" id="current-password" className="form-input"/>
            </div>
            <div className="form-group">
                <label className="form-label" for="new-password">New Password</label>
                <input type="password" id="new-password" className="form-input"/>
            </div>
            <div className="form-group">
                <label className="form-label" for="confirm-password">Confirm New Password</label>
                <input type="password" id="confirm-password" className="form-input"/>
            </div>
            <button className="btn btn-primary">Update Password</button>
        </div>
    </div>
  )
}

export default Profile