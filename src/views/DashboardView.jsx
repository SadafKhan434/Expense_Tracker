import React, { useState } from 'react';
import { auth } from '../firebaseConfig';

const DashboardView = ({ onLogout }) => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerifyEmail = async () => {
    setLoading(true);
    setMessage('');

    
    const idToken = await auth.currentUser.getIdToken();
    
    
    const API_KEY = auth.config.apiKey;
    const url = https//identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key="AIzaSyCbIQIMC1ofR4zskI4qdRDwir8X";


    try {
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: "VERIFY_EMAIL",
          idToken: idToken
        })
      });

      
      if (response.ok) {
        setMessage('Check your email , you might have recieved a verification link . Click on it to verify.');
      } else {
        setMessage('Failed to send link. Please try again later.');
      }
    } catch (err) {
      setMessage('An error occurred.');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Welcome to Expense Tracker</h1>

      
      <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <p>Is your Email Id verified?</p>
        
        <button 
          onClick={handleVerifyEmail} 
          disabled={loading}
          style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {loading ? 'Sending...' : 'Verify Email id'}
        </button>

        
        {message && <p style={{ marginTop: '15px', fontWeight: 'bold', color: 'blue' }}>{message}</p>}
      </div>

      <button onClick={onLogout} style={{ background: '#dc3545', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }}>
        Logout
      </button>
    </div>
  );
};

export default DashboardView;
