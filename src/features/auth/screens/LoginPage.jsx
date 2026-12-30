import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';
import useLoginController from '../controllers/useLoginController';

const LoginPage = () => {
    const {handleSubmit, handleEmailChange, handlePasswordChange, message} =  useLoginController();

   

  return (
    <div className="page needToBeCentered auth-page">
      <section className="card auth-card" aria-labelledby="login-heading">
        <h1 id="login-heading">Sign in</h1>
        <p className="auth-intro">Enter your account details to continue.</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email_field">Email address</label>
            <input type="email" id="email_field" autoComplete="email" onChange={handleEmailChange}/>
          </div>
          <div className="field">
            <label htmlFor="password_field">Password</label>
            <input
              type="password"
              id="password_field"
              autoComplete="current-password"
              onChange={handlePasswordChange}
            />
          </div>
          <button type="submit">Sign in</button>
        {message && <span className="auth-message">{message}</span>}
        </form>
        <p className="auth-switch">
          New to Bingo? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </div>
  )
}

export default LoginPage