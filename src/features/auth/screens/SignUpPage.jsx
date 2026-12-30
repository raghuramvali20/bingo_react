import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';
import useSignUpController from '../controllers/useSignUpController';

const SignUpPage = () => {
  const {
    handleSubmit,
    handleDisplayNameChange,
    handleEmailChange,
    handlePasswordChange,
    message,
  } = useSignUpController();

  return (
    <div className="page needToBeCentered auth-page">
      <section className="card auth-card" aria-labelledby="signup-heading">
        <h1 id="signup-heading">Create your account</h1>
        <p className="auth-intro">Sign up to start playing Bingo.</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="display_name_field">Display name</label>
            <input
              type="text"
              id="display_name_field"
              autoComplete="name"
              onChange={handleDisplayNameChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="signup_email_field">Email address</label>
            <input
              type="email"
              id="signup_email_field"
              autoComplete="email"
              onChange={handleEmailChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="signup_password_field">Password</label>
            <input
              type="password"
              id="signup_password_field"
              autoComplete="new-password"
              onChange={handlePasswordChange}
              required
            />
          </div>
          <button type="submit">Create account</button>
          {message && <span className="auth-message" role="status">{message}</span>}
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </div>
  );
};

export default SignUpPage;