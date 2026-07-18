import React from 'react';

const DashboardView = ({ onLogout, isProfileComplete, onCompleteProfileClick }) => {
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      
      
      {!isProfileComplete && (
        <div style={{
          backgroundColor: '#fff3cd',
          color: '#856404',
          padding: '12px 20px',
          borderBottom: '1px solid #ffeeba',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '14px'
        }}>
          <span><strong>Your profile is incomplete.</strong> Please fill out your details to activate your account features.</span>
          <button 
            onClick={onCompleteProfileClick}
            style={{
              backgroundColor: '#ffc107',
              color: '#212529',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Complete Profile
          </button>
        </div>
      )}

    
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '60px' }}>
        <h1 style={{ color: '#333' }}>Welcome to Expense Tracker</h1>
        <button 
          onClick={onLogout} 
          style={{ background: '#dc3545', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginTop: '20px' }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default DashboardView;
