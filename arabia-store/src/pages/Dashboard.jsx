import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import { ShoppingCart, ShoppingBag, Users, Wallet } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function Dashboard({ onMenuClick }) {
  const { userData } = useAuth();
  const [stats, setStats] = useState({ sales:0, purchases:0, customers:0, treasury:0 });
  const chartData = [
    {name:'يناير',مبيعات:4000,مشتريات:2400},{name:'فبراير',مبيعات:3000,مشتريات:1398},
    {name:'مارس',مبيعات:5000,مشتريات:3200},{name:'أبريل',مبيعات:4500,مشتريات:2800},
    {name:'مايو',مبيعات:6000,مشتريات:3500},{name:'يونيو',مبيعات:5500,مشتريات:3000},
  ];
  useEffect(() => { loadStats(); }, []);
  const loadStats = async () => {
    try {
      const s = await getDocs(collection(db,'sales'));
      const p = await getDocs(collection(db,'purchases'));
      const c = await getDocs(collection(db,'customers'));
      let ts=0,tp=0;
      s.forEach(d=>ts+=(d.data().total||0));
      p.forEach(d=>tp+=(d.data().total||0));
      setStats({sales:ts,purchases:tp,customers:c.size,treasury:ts-tp});
    } catch(e){}
  };
  const cards = [
    {label:"إجمالي المبيعات",value:stats.sales.toLocaleString()+" ج",icon:ShoppingCart,color:"#6366f1",bg:"#eef2ff"},
    {label:"إجمالي المشتريات",value:stats.purchases.toLocaleString()+" ج",icon:ShoppingBag,color:"#f59e0b",bg:"#fffbeb"},
    {label:"العملاء",value:stats.customers,icon:Users,color:"#10b981",bg:"#ecfdf5"},
    {label:"رصيد الصندوق",value:stats.treasury.toLocaleString()+" ج",icon:Wallet,color:"#3b82f6",bg:"#eff6ff"},
  ];
  return (
    <div className="page">
      <Header title="الداشبورد" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <p className="welcome">أهلاً، {userData?.name} 👋</p>
        <div className="stats-grid">
          {cards.map((c,i)=>(
            <div key={i} className="stat-card" style={{borderTop:"4px solid "+c.color}}>
              <div className="stat-icon" style={{background:c.bg}}><c.icon size={24} color={c.color}/></div>
              <div><p className="stat-label">{c.label}</p><p className="stat-value">{c.value}</p></div>
            </div>
          ))}
        </div>
        <div className="chart-card">
          <h3 className="card-title">المبيعات والمشتريات</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{fontSize:12}}/><YAxis tick={{fontSize:12}}/><Tooltip/>
              <Bar dataKey="مبيعات" fill="#6366f1" radius={[4,4,0,0]}/>
              <Bar dataKey="مشتريات" fill="#f59e0b" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}