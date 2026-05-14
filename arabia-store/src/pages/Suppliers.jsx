import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import Header from '../components/Header';
import { Plus, Trash2, X, Phone } from 'lucide-react';
export default function Suppliers({ onMenuClick }) {
  const [suppliers, setSuppliers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({name:'',phone:'',product:'',notes:''});
  useEffect(()=>{loadSuppliers();},[]);
  const loadSuppliers = async () => {
    const snap = await getDocs(query(collection(db,'suppliers'),orderBy('createdAt','desc')));
    setSuppliers(snap.docs.map(d=>({id:d.id,...d.data()})));
  };
  const handleAdd = async (e) => {
    e.preventDefault(); setLoading(true);
    await addDoc(collection(db,'suppliers'),{...form,createdAt:serverTimestamp()});
    setForm({name:'',phone:'',product:'',notes:''}); setShowModal(false); await loadSuppliers(); setLoading(false);
  };
  const handleDelete = async (id) => {
    if(window.confirm('مسح المورد ده؟')){await deleteDoc(doc(db,'suppliers',id));await loadSuppliers();}
  };
  return (
    <div className="page">
      <Header title="الموردين" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <div className="page-header">
          <h2 className="page-title">قائمة الموردين ({suppliers.length})</h2>
          <button className="btn-add" onClick={()=>setShowModal(true)}><Plus size={20}/>مورد جديد</button>
        </div>
        {suppliers.length===0?<div className="empty-state"><p>🚚</p><p>مفيش موردين لسه</p></div>:(
          <div className="list">{suppliers.map(s=>(
            <div key={s.id} className="list-item">
              <div className="customer-avatar" style={{background:"#fffbeb",color:"#f59e0b"}}>{s.name?.[0]||"م"}</div>
              <div className="list-item-main">
                <p className="list-item-title">{s.name}</p>
                {s.phone&&<p className="list-item-sub"><Phone size={12}/>{s.phone}</p>}
                {s.product&&<p className="list-item-sub">📦 {s.product}</p>}
              </div>
              <button className="btn-delete" onClick={()=>handleDelete(s.id)}><Trash2 size={16}/></button>
            </div>
          ))}</div>
        )}
      </div>
      {showModal&&(
        <div className="modal-overlay"><div className="modal">
          <div className="modal-header"><h3>مورد جديد</h3><button onClick={()=>setShowModal(false)}><X size={22}/></button></div>
          <form onSubmit={handleAdd} className="modal-form">
            <div className="form-group"><label>اسم المورد *</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
            <div className="form-group"><label>التليفون</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="01xxxxxxxxx"/></div>
            <div className="form-group"><label>المنتج / التخصص</label><input value={form.product} onChange={e=>setForm({...form,product:e.target.value})}/></div>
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