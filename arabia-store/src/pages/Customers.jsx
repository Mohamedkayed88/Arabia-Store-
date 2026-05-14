import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import Header from '../components/Header';
import { Plus, Trash2, X, Phone, MapPin } from 'lucide-react';
export default function Customers({ onMenuClick }) {
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({name:'',phone:'',address:'',notes:''});
  useEffect(()=>{loadCustomers();},[]);
  const loadCustomers = async () => {
    const snap = await getDocs(query(collection(db,'customers'),orderBy('createdAt','desc')));
    setCustomers(snap.docs.map(d=>({id:d.id,...d.data()})));
  };
  const handleAdd = async (e) => {
    e.preventDefault(); setLoading(true);
    await addDoc(collection(db,'customers'),{...form,createdAt:serverTimestamp()});
    setForm({name:'',phone:'',address:'',notes:''}); setShowModal(false); await loadCustomers(); setLoading(false);
  };
  const handleDelete = async (id) => {
    if(window.confirm('مسح العميل ده؟')){await deleteDoc(doc(db,'customers',id));await loadCustomers();}
  };
  const filtered = customers.filter(c=>c.name?.includes(search)||c.phone?.includes(search));
  return (
    <div className="page">
      <Header title="العملاء" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <div className="page-header">
          <h2 className="page-title">قائمة العملاء ({customers.length})</h2>
          <button className="btn-add" onClick={()=>setShowModal(true)}><Plus size={20}/>عميل جديد</button>
        </div>
        <input className="search-input" placeholder="🔍 بحث..." value={search} onChange={e=>setSearch(e.target.value)}/>
        {filtered.length===0?<div className="empty-state"><p>👥</p><p>مفيش عملاء لسه</p></div>:(
          <div className="list">{filtered.map(c=>(
            <div key={c.id} className="list-item">
              <div className="customer-avatar">{c.name?.[0]||"ع"}</div>
              <div className="list-item-main">
                <p className="list-item-title">{c.name}</p>
                {c.phone&&<p className="list-item-sub"><Phone size={12}/>{c.phone}</p>}
                {c.address&&<p className="list-item-sub"><MapPin size={12}/>{c.address}</p>}
              </div>
              <button className="btn-delete" onClick={()=>handleDelete(c.id)}><Trash2 size={16}/></button>
            </div>
          ))}</div>
        )}
      </div>
      {showModal&&(
        <div className="modal-overlay"><div className="modal">
          <div className="modal-header"><h3>عميل جديد</h3><button onClick={()=>setShowModal(false)}><X size={22}/></button></div>
          <form onSubmit={handleAdd} className="modal-form">
            <div className="form-group"><label>الاسم *</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
            <div className="form-group"><label>التليفون</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="01xxxxxxxxx"/></div>
            <div className="form-group"><label>العنوان</label><input value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></div>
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