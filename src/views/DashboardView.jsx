import React from 'react';

const DashboardView = ({ onLogout }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', fontFamily: 'sans-serif' }}>
    
      <h1 style={{ color: '#333', fontSize: '2rem', fontWeight: 'bold' }}>
        Welcome to Expense Tracker
      </h1>
      
      <button 
        onClick={onLogout} 
        style={{ marginTop: '20px', padding: '10px 20px', fontSize: '16px', background: '#DC3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
      >
        Logout
      </button>
    </div>
  );
};

export default DashboardView;
