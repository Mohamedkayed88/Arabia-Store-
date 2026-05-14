import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import Header from '../components/Header';
import { Plus, Trash2, X, TrendingUp, TrendingDown } from 'lucide-react';
export default function Treasury({ onMenuClick }) {
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({type:'وارد',amount:'',description:'',category:''});
  useEffect(()=>{loadTransactions();},[]);
  const loadTransactions = async () => {
    const snap = await getDocs(query(collection(db,'treasury'),orderBy('createdAt','desc')));
    setTransactions(snap.docs.map(d=>({id:d.id,...d.data()})));
  };
  const handleAdd = async (e) => {
    e.preventDefault(); setLoading(true);
    await addDoc(collection(db,'treasury'),{...form,amount:Number(form.amount),createdAt:serverTimestamp()});
    setForm({type:'وارد',amount:'',description:'',category:''}); setShowModal(false); await loadTransactions(); setLoading(false);
  };
  const handleDelete = async (id) => {
    if(window.confirm('مسح المعاملة دي؟')){await deleteDoc(doc(db,'treasury',id));await loadTransactions();}
  };
  const income = transactions.filter(t=>t.type==='وارد').reduce((s,t)=>s+t.amount,0);
  const expenses = transactions.filter(t=>t.type==='صادر').reduce((s,t)=>s+t.amount,0);
  return (
    <div className="page">
      <Header title="الصندوق" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <div className="page-header">
          <h2 className="page-title">الصندوق والمصروفات</h2>
          <button className="btn-add" onClick={()=>setShowModal(true)}><Plus size={20}/>معاملة</button>
        </div>
        <div className="treasury-summary">
          <div className="treasury-card green"><TrendingUp size={20}/><div><p>الوارد</p><strong>{income.toLocaleString()} ج</strong></div></div>
          <div className="treasury-card red"><TrendingDown size={20}/><div><p>الصادر</p><strong>{expenses.toLocaleString()} ج</strong></div></div>
          <div className="treasury-card blue"><div><p>الرصيد</p><strong>{(income-expenses).toLocaleString()} ج</strong></div></div>
        </div>
        {transactions.length===0?<div className="empty-state"><p>💰</p><p>مفيش معاملات لسه</p></div>:(
          <div className="list">{transactions.map(t=>(
            <div key={t.id} className="list-item">
              <div className={"type-icon "+(t.type==='وارد'?'green':'red')}>{t.type==='وارد'?<TrendingUp size={16}/>:<TrendingDown size={16}/>}</div>
              <div className="list-item-main"><p className="list-item-title">{t.description}</p>{t.category&&<p className="list-item-sub">{t.category}</p>}</div>
              <div className="list-item-end">
                <p className={t.type==='وارد'?'amount-green':'amount-red'}>{t.type==='وارد'?'+':'-'}{t.amount?.toLocaleString()} ج</p>
                <button className="btn-delete" onClick={()=>handleDelete(t.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          ))}</div>
        )}
      </div>
      {showModal&&(
        <div className="modal-overlay"><div className="modal">
          <div className="modal-header"><h3>معاملة جديدة</h3><button onClick={()=>setShowModal(false)}><X size={22}/></button></div>
          <form onSubmit={handleAdd} className="modal-form">
            <div className="form-group"><label>النوع</label>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>وارد</option><option>صادر</option></select></div>
            <div className="form-group"><label>المبلغ</label><input type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required/></div>
            <div className="form-group"><label>البيان</label><input value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required/></div>
            <div className="form-group"><label>التصنيف</label><input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="مثل: إيجار، رواتب..."/></div>
            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={()=>setShowModal(false)}>إلغاء</button>
              <button type="submit" className="btn-primary" disabled={loading}>{loading?"جارى...":"حفظ"}</button>
            </div>
          </form>
        </div></div>
      )}
    </div>
  );
}