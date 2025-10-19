import React from 'react'
import './Auth.scss'

function Auth() {
  return (
    <div id="auth-page" class="auth-container">
        <div class="auth-card">
            <div class="auth-header">
                <h1 class="auth-title">CryptoWealth</h1>
                <p class="auth-subtitle">Sign in to access your crypto portfolio</p>
            </div>
            <form id="login-form">
                <div class="form-group">
                    <label class="form-label" for="email">Email</label>
                    <input type="email" id="email" class="form-input" placeholder="Enter your email" required />
                </div>
                <div class="form-group">
                    <label class="form-label" for="password">Password</label>
                    <input type="password" id="password" class="form-input" placeholder="Enter your password" required/>
                </div>
                <button type="submit" class="btn btn-primary">Sign In</button>
            </form>
            <div class="auth-footer">
                <p>Don't have an account? <a href="#" class="auth-link" id="show-register">Sign Up</a></p>
            </div>
        </div>
	</div>
  )
}

export default Auth;