import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import Header from '../components/Header';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
const COLORS = ['#6366f1','#f59e0b','#10b981','#ef4444'];
export default function Reports({ onMenuClick }) {
  const [data, setData] = useState({sales:0,purchases:0,customers:0,suppliers:0});
  useEffect(()=>{loadData();},[]);
  const loadData = async () => {
    const s = await getDocs(collection(db,'sales'));
    const p = await getDocs(collection(db,'purchases'));
    const c = await getDocs(collection(db,'customers'));
    const sup = await getDocs(collection(db,'suppliers'));
    let ts=0,tp=0;
    s.forEach(d=>ts+=(d.data().total||0));
    p.forEach(d=>tp+=(d.data().total||0));
    setData({sales:ts,purchases:tp,customers:c.size,suppliers:sup.size});
  };
  const barData = [{name:'المبيعات',قيمة:data.sales},{name:'المشتريات',قيمة:data.purchases}];
  const pieData = [{name:'العملاء',value:data.customers},{name:'الموردين',value:data.suppliers}];
  const profit = data.sales - data.purchases;
  return (
    <div className="page">
      <Header title="التقارير" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <h2 className="page-title">ملخص عام</h2>
        <div className={"profit-banner "+(profit>=0?'profit':'loss')}>
          <p>{profit>=0?'📈 صافي الربح':'📉 صافي الخسارة'}</p>
          <strong>{Math.abs(profit).toLocaleString()} ج</strong>
        </div>
        <div className="chart-card">
          <h3 className="card-title">مقارنة المبيعات والمشتريات</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData}>
              <XAxis dataKey="name"/><YAxis/><Tooltip/>
              <Bar dataKey="قيمة" fill="#6366f1" radius={[6,6,0,0]}>
                {barData.map((_,i)=><Cell key={i} fill={COLORS[i]}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}