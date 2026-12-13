import React, { useState } from 'react';
import { BrandMark, PlayDiagram } from './LegacySignIn';
import { signIn, signUp } from '../api/client';
import { Button, Field, ImageInput, Icon, Modal } from '../components/UI';

export default function AuthScreen({ initialScreen = 'welcome', onSignIn }) {
  const [screen, setScreen] = useState(initialScreen);
  const [show, setShow] = useState(false);
  const [photo, setPhoto] = useState('');
  const [forgot, setForgot] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  function navigate(page) { setScreen(page); setError(''); }
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setError('');
    if (screen === 'signup' && values.password !== values.confirm) return setError('Passwords do not match.');
    setBusy(true);
    try {
      const user = screen === 'signup'
        ? await signUp({ firstName: values.firstName, lastName: values.lastName, username: values.username.trim(), email: values.email, password: values.password, ...(photo && { photo }) })
        : await signIn(values.email, values.password);
      onSignIn(user, screen === 'signin');
    } catch (err) { setError(err.message); setBusy(false); }
  }
  return <main className="page-shell auth-shell">
    <section className="story-panel auth-showcase">
      <header className="site-header">
        <BrandMark />
        <span className="header-note"><span className="live-dot" /> FOOTBALL TRAINING PLATFORM</span>
      </header>

      <div className="showcase-heading">
        <h1>GameIQ <span>Mobile App</span></h1>
        <p>PREMIUM CONCEPT <i /> THE SPORTS ACADEMY EDITION</p>
      </div>

      <div className="phone-stage" aria-label="GameIQ app preview">
        <article className="phone-preview phone-welcome">
          <div className="phone-status"><span>9:41</span><span>••• 100</span></div>
          <div className="phone-nav"><BrandMark /><div className="phone-dots"><i /><i /><i /></div></div>
          <div className="phone-hero-art"><span className="football-silhouette" /></div>
          <div className="phone-copy"><p>WELCOME TO GAMEIQ</p><h3>Train Your Mind.<br /><em>Elevate Your Game.</em></h3><small>Learn the game. Build your football IQ.<br />Make every rep count.</small></div>
          <div className="phone-actions"><strong>Get Started <span>→</span></strong><span>Sign In</span></div>
        </article>

        <article className="phone-preview phone-signin">
          <div className="phone-status"><span>9:41</span><span>••• 100</span></div>
          <div className="phone-nav"><span className="phone-back">← &nbsp; Welcome</span></div>
          <div className="phone-copy phone-form-preview"><p>WELCOME BACK</p><h3>Let’s get back<br /><em>in the game.</em></h3><small>Sign in to pick up where you left off.</small></div>
          <div className="phone-fields"><label>Email<div><span>▭</span> player@gameiq.app</div></label><label>Password<div><span>▢</span> •••••••• <b>◉</b></div></label></div>
          <strong className="phone-submit">Sign In <span>→</span></strong>
        </article>

        <article className="phone-preview phone-home">
          <div className="phone-status"><span>9:41</span><span>••• 100</span></div>
          <div className="phone-nav"><BrandMark /><span className="phone-bell">♢</span></div>
          <div className="phone-copy phone-home-copy"><p>PLAYER</p><h3>Let’s get after it, <em>Player.</em></h3></div>
          <div className="training-snapshot"><div><span>YOUR TRAINING SNAPSHOT</span><strong>0 <small>Total XP</small></strong></div><p>New training experience starts here.</p></div>
          <div className="question-card"><p>COMING SOON</p><h4>Your next question.</h4><small>Ask a football question and build a smarter training plan.</small><strong>Ask a Football Question →</strong></div>
          <div className="phone-tabs"><span className="active">⌂<small>Home</small></span><span>◉<small>Training</small></span><span>♙<small>Profile</small></span></div>
        </article>
      </div>

      <footer className="auth-benefits">
        <div><Icon name="book" size={30} /><strong>BUILD FOOTBALL IQ</strong><small>Learn concepts. Read the game.</small></div>
        <div><Icon name="football" size={30} /><strong>TRAIN SMARTER</strong><small>Personalized, game-based reps.</small></div>
        <div><Icon name="chart" size={30} /><strong>TRACK PROGRESS</strong><small>Earn XP and see your growth.</small></div>
        <div><Icon name="star" size={30} /><strong>AI-POWERED TRAINING</strong><small>Ask questions and get guidance.</small></div>
      </footer>
    </section>
    <section className="login-panel"><div className="login-top"><span>YOUR FOOTBALL JOURNEY</span></div>
      <div className="login-content auth-content"><div className="auth-brand"><BrandMark /></div>
        {screen === 'welcome' ? <><p className="form-kicker">WELCOME TO GAMEIQ</p><h2>Train Your Mind.<br /><span>Elevate Your Game.</span></h2><p className="form-subtitle">Learn the game. Build your football IQ. Make every rep count.</p><div className="stack"><Button onClick={() => navigate('signup')} icon="arrow">Get Started</Button><Button secondary onClick={() => navigate('signin')}>Sign In</Button></div></> : <>
          <button className="text-button auth-back" onClick={() => navigate('welcome')}><Icon name="back" size={16} /> Welcome</button><p className="form-kicker">{screen === 'signup' ? 'YOUR NEXT CHAPTER' : 'WELCOME BACK'}</p><h2>{screen === 'signup' ? 'Get in the game.' : 'Let’s get back in the game.'}</h2><p className="form-subtitle">{screen === 'signup' ? 'Create your account to save your progress and levels.' : 'Sign in to pick up where you left off.'}</p>
          <form className="app-form" onSubmit={submit} key={screen}>
            {screen === 'signup' && <><div className="form-grid"><Field label="First name" name="firstName" autoComplete="given-name" required maxLength={40} /><Field label="Last name" name="lastName" autoComplete="family-name" required maxLength={40} /></div><Field label="Username" name="username" autoComplete="username" required minLength={3} maxLength={24} pattern="[a-zA-Z0-9_]+" title="3–24 letters, numbers, or underscores" /></>}
            <Field label="Email" type="email" name="email" autoComplete="email" required maxLength={120} />
            <label className="field">Password<div className="password-field"><input type={show ? 'text' : 'password'} name="password" required minLength={screen === 'signup' ? 8 : undefined} autoComplete={screen === 'signup' ? 'new-password' : 'current-password'} /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'HIDE' : 'SHOW'}</button></div></label>
            {screen === 'signup' ? <><Field label="Confirm password" name="confirm" type={show ? 'text' : 'password'} required autoComplete="new-password" /><ImageInput value={photo} onChange={setPhoto} label="Profile picture (optional)" /></> : <button type="button" className="text-button" onClick={() => setForgot(true)}>Forgot password?</button>}
            {error && <p className="error" role="alert">{error}</p>}
            <Button type="submit" icon="arrow" disabled={busy}>{busy ? 'Please wait…' : screen === 'signup' ? 'Create Account' : 'Sign In'}</Button>
            {busy && <p role="status" className="muted small">The server may take up to a minute to wake up.</p>}
          </form><p className="auth-switch">{screen === 'signup' ? 'Already have an account?' : 'New to GameIQ?'} <button className="text-button" onClick={() => navigate(screen === 'signup' ? 'signin' : 'signup')}>{screen === 'signup' ? 'Sign In' : 'Create Account'}</button></p>
        </>}
        <p className="development-note"><Icon name="lock" size={15} /> Your profile, progress, and generated levels are saved to your account. Teams and play versions are still saved on this device only.</p>
      </div><footer className="login-footer"><span>© {new Date().getFullYear()} GAMEIQ</span><span>FOOTBALL TRAINING</span></footer>
    </section>
    {forgot && <Modal title="Password recovery" onClose={() => setForgot(false)}><p className="muted">Password reset isn’t available yet. Email <a href="mailto:hello@gameiq.app?subject=GameIQ%20password%20reset">hello@gameiq.app</a> from your account’s email address and we’ll help you get back in.</p><Button onClick={() => setForgot(false)}>Back to Sign In</Button></Modal>}
  </main>;
}

export function RoleSetup({ onFinish }) {
  const [role, setRole] = useState(null);
  return <Modal title={role ? 'What’s your next move?' : 'Coach or kid?'} onClose={() => onFinish('kid', null)}>
    <p className="app-eyebrow">{role ? 'STEP 02 / 02' : 'STEP 01 / 02'}</p><p className="muted">{role ? 'Choose how you want to get started.' : 'Tell us who you are so we can get you started.'}</p>
    <div className="stack">{!role ? <><Button secondary onClick={() => setRole('coach')} icon="team">I’m a coach</Button><Button secondary onClick={() => setRole('kid')} icon="football">I’m a player</Button></> : <><Button onClick={() => onFinish(role, role === 'coach' ? 'create' : 'join')}>{role === 'coach' ? 'Create a team' : 'Join a team'}</Button>{role === 'coach' && <Button secondary onClick={() => onFinish(role, 'join')}>Log in to a team</Button>}<Button secondary onClick={() => onFinish(role, null)} icon="user">I’m doing this on my own</Button><p className="muted small">Build your football IQ at your own pace. You can join a team later.</p><button className="text-button" onClick={() => setRole(null)}>Back</button></>}</div>
  </Modal>;
}
