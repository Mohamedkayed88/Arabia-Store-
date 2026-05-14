import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import Header from '../components/Header';
import { Plus, Trash2, X } from 'lucide-react';
export default function Purchases({ onMenuClick }) {
  const [purchases, setPurchases] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({supplierName:'',items:'',total:'',paymentMethod:'كاش'});
  useEffect(()=>{loadPurchases();},[]);
  const loadPurchases = async () => {
    const snap = await getDocs(query(collection(db,'purchases'),orderBy('createdAt','desc')));
    setPurchases(snap.docs.map(d=>({id:d.id,...d.data()})));
  };
  const handleAdd = async (e) => {
    e.preventDefault(); setLoading(true);
    await addDoc(collection(db,'purchases'),{...form,total:Number(form.total),createdAt:serverTimestamp()});
    setForm({supplierName:'',items:'',total:'',paymentMethod:'كاش'});
    setShowModal(false); await loadPurchases(); setLoading(false);
  };
  const handleDelete = async (id) => {
    if(window.confirm('مسح الفاتورة؟')){await deleteDoc(doc(db,'purchases',id));await loadPurchases();}
  };
  return (
    <div className="page">
      <Header title="المشتريات" onMenuClick={onMenuClick}/>
      <div className="page-content">
        <div className="page-header">
          <h2 className="page-title">فواتير المشتريات</h2>
          <button className="btn-add" onClick={()=>setShowModal(true)}><Plus size={20}/>فاتورة جديدة</button>
        </div>
        <div className="total-banner" style={{background:'#fffbeb',borderColor:'#f59e0b'}}>
          إجمالي المشتريات: <strong style={{color:'#f59e0b'}}>{purchases.reduce((s,i)=>s+(i.total||0),0).toLocaleString()} ج</strong>
        </div>
        {purchases.length===0?<div className="empty-state"><p>🛍️</p><p>مفيش مشتريات لسه</p></div>:(
          <div className="list">{purchases.map(p=>(
            <div key={p.id} className="list-item">
              <div className="list-item-main">
                <p className="list-item-title">{p.supplierName||'مورد'}</p>
                <p className="list-item-sub">{p.items}</p>
                <span className="badge-method">{p.paymentMethod}</span>
              </div>
              <div className="list-item-end">
                <p className="amount-red">{p.total?.toLocaleString()} ج</p>
                <button className="btn-delete" onClick={()=>handleDelete(p.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          ))}</div>
        )}
      </div>
      {showModal&&(
        <div className="modal-overlay"><div className="modal">
          <div className="modal-header"><h3>فاتورة مشتريات</h3><button onClick={()=>setShowModal(false)}><X size={22}/></button></div>
          <form onSubmit={handleAdd} className="modal-form">
            <div className="form-group"><label>اسم المورد</label><input value={form.supplierName} onChange={e=>setForm({...form,supplierName:e.target.value})}/></div>
            <div className="form-group"><label>الأصناف</label><textarea value={form.items} onChange={e=>setForm({...form,items:e.target.value})} rows={3}/></div>
            <div className="form-group"><label>الإجمالي</label><input type="number" value={form.total} onChange={e=>setForm({...form,total:e.target.value})} required/></div>
            <div className="form-group"><label>طريقة الدفع</label>
              <select value={form.paymentMethod} onChange={e=>setForm({...form,paymentMethod:e.target.value})}>
                <option>كاش</option><option>فيزا</option><option>تحويل</option><option>آجل</option>
              </select>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={()=>setShowModal(false)}>إلغاء</button>
              <button type="submit" className="btn-primary" disabled={loading}>{loading?'جارى...':'حفظ'}</button>
            </div>
          </form>
        </div></div>
      )}
    </div>
  );
}
