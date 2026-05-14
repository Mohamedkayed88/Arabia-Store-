import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, ShoppingCart, ShoppingBag, Users, Truck, Wallet, BarChart3, LogOut, Crown, X } from 'lucide-react';
const links = [
  {to:'/',icon:LayoutDashboard,label:'الداشبورد'},
  {to:'/sales',icon:ShoppingCart,label:'المبيعات'},
  {to:'/purchases',icon:ShoppingBag,label:'المشتريات'},
  {to:'/customers',icon:Users,label:'العملاء'},
  {to:'/suppliers',icon:Truck,label:'الموردين'},
  {to:'/treasury',icon:Wallet,label:'الصندوق'},
  {to:'/reports',icon:BarChart3,label:'التقارير'},
];
export default function Sidebar({ open, onClose }) {
  const { userData, logout, isPro, isMaster } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => { await logout(); navigate('/login'); };
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose}/>}
      <aside className={"sidebar "+(open?"open":"")}>
        <div className="sidebar-header">
          <div className="logo"><span className="logo-icon">💰</span><span className="logo-text">Arabia Cash</span></div>
          <button className="close-btn" onClick={onClose}><X size={20}/></button>
        </div>
        <div className="user-info">
          <div className="user-avatar">{userData?.name?.[0]||"U"}</div>
          <div><p className="user-name">{userData?.name||"مستخدم"}</p>
          <span className={"badge "+(isPro?"badge-pro":"badge-trial")}>{isMaster?"👑 ماستر":isPro?"⭐ برو":"🕐 تجريبي"}</span></div>
        </div>
        <nav className="sidebar-nav">
          {links.map(({to,icon:Icon,label})=>(
            <NavLink key={to} to={to} end={to==="/"} className={({isActive})=>"nav-link "+(isActive?"active":"")} onClick={onClose}>
              <Icon size={20}/><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        {!isPro&&<div className="upgrade-box"><Crown size={24} color="#f59e0b"/><p>ترقية للنسخة Pro</p>
          <button className="btn-upgrade" onClick={()=>{navigate('/upgrade');onClose();}}>ترقية الآن</button></div>}
        <button className="logout-btn" onClick={handleLogout}><LogOut size={18}/><span>تسجيل خروج</span></button>
      </aside>
    </>
  );
}