'use client';

import { FormEvent, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

type AuthMode = 'login' | 'signup';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const resetFeedback = () => {
    setMessage('');
    setIsError(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    resetFeedback();

    try {
      const endpoint = mode === 'login' ? '/api/login' : '/api/signup';
      const payload =
        mode === 'login'
          ? { email, password }
          : { name: name.trim(), email, password };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setIsError(true);
        setMessage(data?.message || 'Request failed.');
        return;
      }

      setIsError(false);
      if (mode === 'login') {
        const userAccountType =
          data?.user?.accountType === 'donor' ? 'donor' : 'general';
        const nextPath =
          searchParams.get('next') ||
          (userAccountType === 'donor' ? '/dashboard/donor' : '/dashboard');
        router.push(nextPath);
        return;
      } else {
        setMessage('Account created. You can now log in.');
        setMode('login');
        setName('');
      }
    } catch (error) {
      setIsError(true);
      setMessage('Network error. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="auth">
        <div className="auth__bg" aria-hidden="true" />
        <section className="auth__container">
          <p className="auth__eyebrow">EcoTree Member Access</p>
          <h1 className="auth__title">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="auth__subtitle">
            {mode === 'login'
              ? 'Log in to track your planted trees and impact dashboard.'
              : 'Sign up to start planting and tracking your verified impact.'}
          </p>

          <div className="auth__switch" role="tablist" aria-label="Auth options">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth__switch-btn ${mode === 'login' ? 'active' : ''}`}
              onClick={() => {
                setMode('login');
                resetFeedback();
              }}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth__switch-btn ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => {
                setMode('signup');
                resetFeedback();
              }}
            >
              Sign Up
            </button>
          </div>

          <form className="auth__form" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <div className="auth__field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
            )}

            <div className="auth__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <div className="auth__field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                minLength={6}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
              />
            </div>

            <button type="submit" disabled={loading} className="auth__submit">
              {loading
                ? mode === 'login'
                  ? 'Logging in...'
                  : 'Creating account...'
                : mode === 'login'
                  ? 'Login'
                  : 'Create Account'}
            </button>
          </form>

          {message && (
            <p className={`auth__message ${isError ? 'error' : 'success'}`}>
              {message}
            </p>
          )}
        </section>

        <style>{`
          .auth {
            position: relative;
            min-height: 100vh;
            padding: 120px 1.5rem 4rem;
            background: var(--clr-dark-bg);
            overflow: hidden;
          }
          .auth__bg {
            position: absolute;
            inset: 0;
            background:
              radial-gradient(ellipse 45% 35% at 22% 16%, rgba(151,188,98,0.18), transparent 70%),
              radial-gradient(ellipse 40% 30% at 85% 85%, rgba(212,168,83,0.15), transparent 72%);
            pointer-events: none;
          }
          .auth__container {
            position: relative;
            z-index: 1;
            margin: 0 auto;
            width: 100%;
            max-width: 520px;
            border-radius: 24px;
            border: 1px solid rgba(151,188,98,0.25);
            background: rgba(11, 30, 23, 0.88);
            backdrop-filter: blur(6px);
            box-shadow: 0 28px 80px rgba(0, 0, 0, 0.45);
            padding: 2rem;
          }
          .auth__eyebrow {
            color: var(--clr-moss);
            font-size: 0.72rem;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            font-weight: 600;
          }
          .auth__title {
            margin-top: 0.5rem;
            font-family: var(--font-display);
            color: #fff;
            font-size: clamp(1.8rem, 4.5vw, 2.3rem);
            line-height: 1.15;
          }
          .auth__subtitle {
            margin-top: 0.65rem;
            color: rgba(255, 255, 255, 0.76);
            font-size: 0.95rem;
            line-height: 1.65;
          }
          .auth__switch {
            margin-top: 1.4rem;
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 999px;
            padding: 0.25rem;
          }
          .auth__switch-btn {
            border: none;
            cursor: pointer;
            border-radius: 999px;
            padding: 0.55rem 0.9rem;
            font-family: var(--font-body);
            font-weight: 600;
            font-size: 0.88rem;
            color: rgba(255, 255, 255, 0.8);
            background: transparent;
            transition: all 0.2s ease;
          }
          .auth__switch-btn.active {
            color: #fff;
            background: var(--clr-primary);
            box-shadow: 0 6px 18px rgba(44, 95, 45, 0.35);
          }
          .auth__form {
            margin-top: 1.25rem;
            display: grid;
            gap: 0.85rem;
          }
          .auth__field {
            display: grid;
            gap: 0.45rem;
          }
          .auth__field label {
            color: rgba(255, 255, 255, 0.86);
            font-size: 0.85rem;
            font-weight: 500;
          }
          .auth__field input {
            width: 100%;
            border-radius: 12px;
            border: 1px solid rgba(151, 188, 98, 0.28);
            background: rgba(255, 255, 255, 0.96);
            color: #1a1a1a;
            padding: 0.78rem 0.88rem;
            outline: none;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }
          .auth__field input:focus {
            border-color: var(--clr-primary);
            box-shadow: 0 0 0 3px rgba(151, 188, 98, 0.25);
          }
          .auth__submit {
            margin-top: 0.35rem;
            width: 100%;
            border: none;
            cursor: pointer;
            border-radius: 12px;
            background: linear-gradient(135deg, var(--clr-primary), #3b7b3c);
            color: #fff;
            font-family: var(--font-body);
            font-size: 0.98rem;
            font-weight: 600;
            padding: 0.84rem 1rem;
            transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
            box-shadow: 0 8px 24px rgba(44, 95, 45, 0.35);
          }
          .auth__submit:hover {
            transform: translateY(-1px);
            box-shadow: 0 12px 30px rgba(44, 95, 45, 0.45);
          }
          .auth__submit:disabled {
            opacity: 0.68;
            cursor: not-allowed;
            transform: none;
          }
          .auth__message {
            margin-top: 0.9rem;
            font-size: 0.88rem;
            padding: 0.65rem 0.75rem;
            border-radius: 10px;
            border: 1px solid transparent;
          }
          .auth__message.success {
            color: #a9f5c5;
            border-color: rgba(169, 245, 197, 0.35);
            background: rgba(22, 163, 74, 0.18);
          }
          .auth__message.error {
            color: #fecaca;
            border-color: rgba(248, 113, 113, 0.4);
            background: rgba(127, 29, 29, 0.35);
          }
          @media (max-width: 560px) {
            .auth {
              padding: 105px 1rem 3rem;
            }
            .auth__container {
              padding: 1.35rem;
              border-radius: 18px;
            }
          }
        `}</style>
      </main>
      <Footer />
    </>
  );
}
