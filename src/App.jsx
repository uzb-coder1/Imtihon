import React, { useState, useEffect } from 'react';
import './App.css';

// Papka nomingiz "jsxlar" bo'lgani uchun yo'lni to'g'ri ko'rsatamiz
import Dashboard from './jsxlar/Dashboard';
import AddDay from './jsxlar/AddDay';
import Stats from './jsxlar/Stats';

function App() {
  // 1. Ma'lumotlarni yuklash (Lazy Initializer)
  const [days, setDays] = useState(() => {
    const saved = localStorage.getItem('life-tracker-data');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  // 2. Ma'lumotlarni saqlash
  useEffect(() => {
    localStorage.setItem('life-tracker-data', JSON.stringify(days));
  }, [days]);

  // 3. Funksiyalar
  const addDay = (newDay) => {
    setDays([...days, { ...newDay, id: Date.now() }]);
    setActiveTab('dashboard'); // Saqlagandan keyin dashboardga qaytish
  };

  const deleteDay = (id) => {
    if (window.confirm("Ushbu kunni o'chirib tashlamoqchimisiz?")) {
      setDays(days.filter(d => d.id !== id));
    }
  };

  const calculateAvg = () => {
    if (days.length === 0) return "0.0";
    const sum = days.reduce((acc, curr) => acc + Number(curr.score), 0);
    return (sum / days.length).toFixed(1);
  };

  return (
    <div className="app-container">
      <header className="main-header">
        <div className="logo">🌟 Life Tracker</div>
        <nav className="nav-menu">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''} 
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={activeTab === 'add' ? 'active' : ''} 
            onClick={() => setActiveTab('add')}
          >
            Add
          </button>
          <button 
            className={activeTab === 'stats' ? 'active' : ''} 
            onClick={() => setActiveTab('stats')}
          >
            Stats
          </button>
        </nav>
      </header>

      <main className="content">
        {/* Sahifalar almashinuvi */}
        {activeTab === 'dashboard' && (
          <Dashboard days={days} avg={calculateAvg()} onDelete={deleteDay} />
        )}
        {activeTab === 'add' && (
          <AddDay onSave={addDay} />
        )}
        {activeTab === 'stats' && (
          <Stats days={days} avg={calculateAvg()} />
        )}
      </main>
    </div>
  );
}

export default App;