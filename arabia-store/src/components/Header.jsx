import React from 'react';
import { Menu, Bell } from 'lucide-react';
export default function Header({ title, onMenuClick }) {
  return (
    <header className="header">
      <button className="menu-btn" onClick={onMenuClick}><Menu size={24}/></button>
      <h1 className="header-title">{title}</h1>
      <button className="notif-btn"><Bell size={22}/></button>
    </header>
  );
}