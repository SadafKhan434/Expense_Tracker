import React, { useState } from 'react';
import { auth } from '../firebaseConfig'; 

import InputField from '../components/InputField';
import SubmitButton from '../components/SubmitButton';
import FormError from '../components/FormError';

const ForgotPasswordView = ({ toggleView }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      
    const API_KEY = auth.config.apiKey;


      
      
      const url = `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key="AIzaSyCbIQIMC1ofR4zskI4qdRDwir8X-000000r_PfKw"`;



      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: "PASSWORD_RESET",
          email: email.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {

        if (data.error && data.error.message) {
          switch (data.error.message) {
            case 'EMAIL_NOT_FOUND':
              throw new Error('There is no user record corresponding to this identifier. The user may have been deleted.');
            case 'INVALID_EMAIL':
              throw new Error('The email address is badly formatted.');
            default:
              throw new Error(data.error.message);
          }
        } else {
          throw new Error('An error occurred while processing your request.');
        }
      }

      
      setSuccessMessage('Check your email, you might have received a password reset link. Click on it to change your password.');
      setEmail('');
    } catch (err) {
      setError(err.message || 'An error occurred.');
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleResetSubmit} style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '380px' }}>
        <h2 style={{ marginBottom: '10px', textAlign: 'center', color: '#333' }}>Reset Password</h2>
        <p style={{ fontSize: '13px', color: '#666', textAlign: 'center', marginBottom: '20px' }}>
          Enter your registered email address to obtain a secure password recovery link.
        </p>
        
        <FormError message={error} />

        {successMessage && (
          <div style={{ backgroundColor: '#e6f4ea', color: '#137333', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px', border: '1px solid #ceead6' }}>
            ✓ {successMessage}
          </div>
        )}

        <InputField 
          label="Email Address" 
          id="resetEmail" 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="name@example.com" 
          required
        />

        <SubmitButton 
          isLoading={loading} 
          isDisabled={!email || loading} 
          text="Send Reset Link" 
          loadingText="Placing request..." 
        />
        
        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
          Remembered your password?{' '}
          <span onClick={() => toggleView('login')} style={{ color: '#007BFF', cursor: 'pointer', fontWeight: 'bold' }}>
            Back to Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default ForgotPasswordView;
