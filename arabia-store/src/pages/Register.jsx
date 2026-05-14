import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await register(email, password, name); navigate('/'); }
    catch { setError('حصل خطأ، جرب تاني'); }
    setLoading(false);
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">💰</div>
        <h2 className="auth-title">إنشاء حساب جديد</h2>
        <p className="auth-sub">نسخة تجريبية مجانية 14 يوم</p>
        {error&&<div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group"><label>الاسم</label>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="اسمك" required/></div>
          <div className="form-group"><label>البريد الإلكتروني</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="example@email.com" required/></div>
          <div className="form-group"><label>كلمة المرور</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="6 أحرف على الأقل" minLength={6} required/></div>
          <button type="submit" className="btn-primary" disabled={loading}>{loading?"جارى التسجيل...":"إنشاء الحساب"}</button>
        </form>
        <p className="auth-footer">عندك حساب؟ <Link to="/login">سجل دخول</Link></p>
      </div>
    </div>
  );
}