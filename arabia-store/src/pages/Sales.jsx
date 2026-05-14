import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import Header from '../components/Header';
import { Plus, Trash2, X } from 'lucide-react';
export default function Sales({ onMenuClick }) {
  const [sales, setSales] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({customerName:'',items:'',total:'',notes:'',paymentMethod:'كاش'});
  useEffect(()=>{loadSales();},[]);
  const loadSales = async () => {
    const snap = await getDocs(query(collection(db,'sales'),orderBy('createdAt','desc')));
    setSales(snap.docs.map(d=>({id:d.id,...d.data()})));
  };
  const handleAdd = async (e) => {
    e.preventDefault(); setLoading(true);
    await addDoc(collection(db,'sales'),{...form,total:Number(form.total),createdAt:serverTimestamp()});
    setForm({customerName:'',items:'',total:'',notes:'',paymentMethod:'كاش'});
    setShowModal(false); await loadSales(); setLoading(false);
  };
  const handleDelete = async (id) => {
    if(window.confirm('مسح الفاتورة دي؟')){await deleteDoc(doc(db,'sales',id));await loadSales();}
  };
  return (
    <div className="page">
      <Header title="المبيعات" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <div className="page-header">
          <h2 className="page-title">فواتير المبيعات</h2>
          <button className="btn-add" onClick={()=>setShowModal(true)}><Plus size={20}/>فاتورة جديدة</button>
        </div>
        <div className="total-banner">إجمالي المبيعات: <strong>{sales.reduce((s,i)=>s+(i.total||0),0).toLocaleString()} ج</strong></div>
        {sales.length===0?<div className="empty-state"><p>🛒</p><p>مفيش مبيعات لسه</p></div>:(
          <div className="list">{sales.map(s=>(
            <div key={s.id} className="list-item">
              <div className="list-item-main">
                <p className="list-item-title">{s.customerName||"عميل"}</p>
                <p className="list-item-sub">{s.items}</p>
                <span className="badge-method">{s.paymentMethod}</span>
              </div>
              <div className="list-item-end">
                <p className="amount-green">{s.total?.toLocaleString()} ج</p>
                <button className="btn-delete" onClick={()=>handleDelete(s.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          ))}</div>
        )}
      </div>
      {showModal&&(
        <div className="modal-overlay"><div className="modal">
          <div className="modal-header"><h3>فاتورة مبيعات جديدة</h3><button onClick={()=>setShowModal(false)}><X size={22}/></button></div>
          <form onSubmit={handleAdd} className="modal-form">
            <div className="form-group"><label>اسم العميل</label><input value={form.customerName} onChange={e=>setForm({...form,customerName:e.target.value})} placeholder="اسم العميل"/></div>
            <div className="form-group"><label>الأصناف</label><textarea value={form.items} onChange={e=>setForm({...form,items:e.target.value})} rows={3}/></div>
            <div className="form-group"><label>الإجمالي (جنيه)</label><input type="number" value={form.total} onChange={e=>setForm({...form,total:e.target.value})} required/></div>
            <div className="form-group"><label>طريقة الدفع</label>
              <select value={form.paymentMethod} onChange={e=>setForm({...form,paymentMethod:e.target.value})}>
                <option>كاش</option><option>فيزا</option><option>تحويل</option><option>آجل</option>
              </select>
            </div>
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