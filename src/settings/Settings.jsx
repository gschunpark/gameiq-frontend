import React, { useState } from 'react';
import { useApp } from '../data/AppContext';
import { Button, Icon, Modal, PageHeading, Panel } from '../components/UI';
import { deleteMe } from '../api/client';

export default function Settings() {
  const { user, saveUser, navigate, logout, reset } = useApp();
  const [section, setSection] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  async function removeAccount() {
    setDeleting(true); setError('');
    try { await deleteMe(); reset('welcome'); }
    catch (err) { setError(err.message); setDeleting(false); }
  }
  const items = [ ['Account Information', 'user', 'account'], ['Edit Profile', 'user', 'edit'], ['Change Password', 'lock', 'password'], ['Notification Preferences', 'bell', 'notifications'], ['Privacy Settings', 'shield', 'privacy'], ['Help and Support', 'book', 'help'], ['About GameIQ', 'football', 'about'] ];
  return <><PageHeading eyebrow="YOUR ACCOUNT, YOUR CONTROL" title="Settings" /><Panel className="settings-list">{items.map(([title, icon, value]) => <button className="settings-row" key={value} onClick={() => value === 'edit' ? navigate('profile/edit') : setSection(value)}><Icon name={icon} /><span>{title}</span><Icon name="arrow" size={18} /></button>)}<button className="settings-row" onClick={logout}><Icon name="logout" /><span>Log Out</span><Icon name="arrow" size={18} /></button><button className="settings-row danger-text" onClick={() => setSection('delete')}><Icon name="user" /><span>Delete Account</span><Icon name="arrow" size={18} /></button></Panel>
    {section && <Modal title={items.find(i => i[2] === section)?.[0] || 'Delete Account'} onClose={() => { setSection(null); setError(''); }}>
      {section === 'account' && <div className="account-info"><p><b>Name</b><span>{user.firstName} {user.lastName}</span></p><p><b>Username</b><span>@{user.username}</span></p><p><b>Email</b><span>{user.email || 'Not provided'}</span></p><p className="muted small">To change your email address, contact support.</p></div>}
      {section === 'password' && <><p className="muted">Changing your password isn’t available in the app yet. Email support and we’ll help you reset it.</p><Button secondary onClick={() => setSection(null)}>Back to Settings</Button></>}
      {section === 'notifications' && <><p className="muted">These preferences are saved to your account. Push and email delivery are not connected yet.</p>{[['training', 'Training updates'], ['team', 'Team updates']].map(([key, label]) => <label className="toggle-row" key={key}>{label}<input type="checkbox" checked={user.notifications[key]} onChange={e => saveUser({ notifications: { ...user.notifications, [key]: e.target.checked } })} /></label>)}</>}
      {section === 'privacy' && <><label className="toggle-row">Show training stats to teammates<input type="checkbox" checked={user.privacy.showStats} onChange={e => saveUser({ privacy: { ...user.privacy, showStats: e.target.checked } })} /></label><p className="muted">This setting is saved to your account. Shared team controls will be added later.</p></>}
      {section === 'help' && <><h3>Using GameIQ</h3><p className="muted">Your profile, lesson progress, and AI-generated levels are saved to your account and follow you to any device you sign in on.</p><p className="muted">Teams, rulebook files, and play versions are still kept on this device only.</p><a className="app-button secondary" href="mailto:hello@gameiq.app?subject=GameIQ%20Support">Email Support</a></>}
      {section === 'about' && <><span className="feature-icon"><Icon name="football" size={32} /></span><h3>GameIQ Football</h3><p className="muted">Train Your Mind. Elevate Your Game.</p><p className="muted">A responsive football app foundation. AI training and rulebook uploads are planned for later. Your account, progress, and generated levels are saved securely.</p></>}
      {section === 'delete' && <><p className="muted">This permanently deletes your account, progress, and saved levels. This cannot be undone.</p>{error && <p className="error" role="alert">{error}</p>}<Button className="danger-button" disabled={deleting} onClick={removeAccount}>{deleting ? 'Deleting…' : 'Delete my account'}</Button></>}
    </Modal>}
  </>;
}
