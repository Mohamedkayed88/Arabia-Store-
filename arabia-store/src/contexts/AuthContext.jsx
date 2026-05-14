import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) { const snap = await getDoc(doc(db, 'users', u.uid)); if (snap.exists()) setUserData(snap.data()); }
      else setUserData(null);
      setLoading(false);
    });
    return unsub;
  }, []);
  const login = (e, p) => signInWithEmailAndPassword(auth, e, p);
  const register = async (e, p, n, role='trial') => {
    const cred = await createUserWithEmailAndPassword(auth, e, p);
    const t = new Date(); t.setDate(t.getDate()+14);
    await setDoc(doc(db,'users',cred.user.uid),{name:n,email:e,role,trialEnd:t.toISOString(),createdAt:serverTimestamp()});
    return cred;
  };
  const logout = () => signOut(auth);
  const isPro = userData?.role==='pro'||userData?.role==='master';
  const isMaster = userData?.role==='master';
  const isTrialExpired = () => { if(isPro) return false; if(!userData?.trialEnd) return false; return new Date()>new Date(userData.trialEnd); };
  return <AuthContext.Provider value={{user,userData,loading,login,register,logout,isPro,isMaster,isTrialExpired}}>{!loading&&children}</AuthContext.Provider>;
}