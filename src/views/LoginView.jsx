import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig'; 

import InputField from '../components/InputField';
import SubmitButton from '../components/SubmitButton';
import FormError from '../components/FormError';

const LoginView = ({ toggleView, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      localStorage.setItem('token', token);
      onLoginSuccess();
    } catch (err) {
      setError(err.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled = !email || !password || loading;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleLoginSubmit} style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '380px' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center', color: '#333' }}>Login</h2>
        
        <FormError message={error} />

        <InputField 
          label="Email" 
          id="email" 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="Enter email" 
        />
        
        <InputField 
          label="Password" 
          id="password" 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="Enter password" 
        />

        
        <div style={{ textAlign: 'right', marginBottom: '15px' }}>
          <span 
            onClick={() => toggleView('forgotPassword')} 
            style={{ color: '#007BFF', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}
          >
            Forgot Password?
          </span>
        </div>

        <SubmitButton 
          isLoading={loading} 
          isDisabled={isButtonDisabled} 
          text="Login" 
          loadingText="Logging in..." 
        />
        
        <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '14px', color: '#666' }}>
          Don't have an account?{' '}
          <span onClick={() => toggleView('signup')} style={{ color: '#007BFF', cursor: 'pointer', fontWeight: 'bold' }}>
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginView;
