import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Sales from './pages/Sales';
import Purchases from './pages/Purchases';
import Customers from './pages/Customers';
import Suppliers from './pages/Suppliers';
import Treasury from './pages/Treasury';
import Reports from './pages/Reports';
import './App.css';

function PrivateRoute({ children }) {
  const { user, isTrialExpired } = useAuth();
  if (!user) return <Navigate to="/login"/>;
  if (isTrialExpired()) return <Navigate to="/expired"/>;
  return children;
}

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  if (!user) return (
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="*" element={<Navigate to="/login"/>}/>
    </Routes>
  );
  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} onClose={()=>setSidebarOpen(false)}/>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<PrivateRoute><Dashboard onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/sales" element={<PrivateRoute><Sales onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/purchases" element={<PrivateRoute><Purchases onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/customers" element={<PrivateRoute><Customers onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/suppliers" element={<PrivateRoute><Suppliers onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/treasury" element={<PrivateRoute><Treasury onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/reports" element={<PrivateRoute><Reports onMenuClick={()=>setSidebarOpen(true)}/></PrivateRoute>}/>
          <Route path="/expired" element={<ExpiredPage/>}/>
          <Route path="*" element={<Navigate to="/"/>}/>
        </Routes>
      </main>
    </div>
  );
}

function ExpiredPage() {
  const { logout } = useAuth();
  return (
    <div className="auth-page">
      <div className="auth-card" style={{textAlign:'center'}}>
        <p style={{fontSize:60}}>⏰</p>
        <h2>انتهت الفترة التجريبية</h2>
        <p style={{color:'#64748b'}}>تواصل مع الإدارة لتفعيل النسخة Pro</p>
        <button className="btn-upgrade" style={{marginTop:16}} onClick={logout}>تسجيل خروج</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout/>
      </AuthProvider>
    </BrowserRouter>
  );
}