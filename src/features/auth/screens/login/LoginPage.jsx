import React, { useState } from 'react'
import "./loginPage.css"
import useLoginController from '../../controllers/useLoginController';

const LoginPage = () => {
    const {handleSubmit, handleEmailChange, handlePasswordChange} =  useLoginController();

   

  return (
    <div className="page needToBeCentered login-page">
      <section className="card login-card" aria-labelledby="login-heading">
        <h1 id="login-heading">Sign in</h1>
        <p className="login-intro">Enter your account details to continue.</p>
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
        </form>
      </section>
    </div>
  )
}

export default LoginPage