import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await login(email, password); navigate('/'); }
    catch { setError('البريد الإلكتروني أو كلمة المرور غلط'); }
    setLoading(false);
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">💰</div>
        <h2 className="auth-title">Arabia Cash</h2>
        <p className="auth-sub">نظام إدارة المتجر</p>
        {error&&<div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group"><label>البريد الإلكتروني</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="example@email.com" required/></div>
          <div className="form-group"><label>كلمة المرور</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required/></div>
          <button type="submit" className="btn-primary" disabled={loading}>{loading?"جارى الدخول...":"تسجيل الدخول"}</button>
        </form>
        <p className="auth-footer">مش عندك حساب؟ <Link to="/register">سجل دلوقتي</Link></p>
      </div>
    </div>
  );
}