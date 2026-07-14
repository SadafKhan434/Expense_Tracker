import React, { useState } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

import InputField from '../components/InputField';
import FormError from '../components/FormError';
import SubmitButton from '../components/SubmitButton';
const firebaseConfig = {
  apiKey: "AIzaSyCbIQIMC1ofR4zskI4qdRDwir8X-r_PfKw",
  authDomain: "expensetracker-ebac4.firebaseapp.com",
  projectId: "expensetracker-ebac4",
  storageBucket: "expensetracker-ebac4.firebasestorage.app",
  messagingSenderId: "846575464307",
  appId: "1:846575464307:web:ac36d1668deef0c0931f06"
};




const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const SignupView = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || !confirmPassword) {
      setError('All fields are mandatory.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password should be at least 6 characters long.');
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("User has successfully signed up.");
      
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('This email is already registered.');
          break;
        case 'auth/invalid-email':
          setError('Please enter a valid email address.');
          break;
        case 'auth/weak-password':
          setError('The password provided is too weak.');
          break;
        default:
          setError(err.message || 'An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled = !email || !password || !confirmPassword;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleSignupSubmit} style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '380px' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center', color: '#333' }}>Sign Up</h2>
        
        <FormError message={error} />

        <InputField label="Email" id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" />
        <InputField label="Password" id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
        <InputField label="Confirm Password" id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter password" />

        <SubmitButton isLoading={loading} isDisabled={isButtonDisabled} text="Register" loadingText="Registering..." />
      </form>
    </div>
  );
};

export default SignupView;
