import React, { useState, useEffect } from 'react';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';

import InputField from './InputField';
import FormError from './FormError';
import SubmitButton from './SubmitButton';

const ProfileCompletionView = ({ onUpdateSuccess, onCancel }) => {
  const [fullName, setFullName] = useState(auth.currentUser?.displayName || '');
  const [profileUrl, setProfileUrl] = useState(auth.currentUser?.photoURL || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  
  const DATABASE_BASE_URL = "https://expensetracker-ebac4-default-rtdb.firebaseio.com/";

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!auth.currentUser) return;

      try {
        setLoading(true);
        const idToken = await auth.currentUser.getIdToken();
        const uid = auth.currentUser.uid;
        
        
        const response = await fetch(
          `${DATABASE_BASE_URL}/users/${uid}.json?auth=${idToken}`
        );

        if (!response.ok) {
          throw new Error('Failed to load profile from database.');
        }

        const data = await response.json();

        if (data) {
          if (data.displayName) setFullName(data.displayName);
          if (data.photoURL) setProfileUrl(data.photoURL);
        }
      } catch (err) {
        console.error("Error fetching data on refresh:", err);
        setError("Could not load your saved profile data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !profileUrl.trim()) {
      setError('Both Full Name and Profile Photo URL are mandatory fields.');
      return;
    }

    try {
      setLoading(true);
      const idToken = await auth.currentUser.getIdToken();
      const uid = auth.currentUser.uid;
      
      
      await updateProfile(auth.currentUser, {
        displayName: fullName.trim(),
        photoURL: profileUrl.trim()
      });

  
      const response = await fetch(
        `${DATABASE_BASE_URL}/users/${uid}.json?auth=${idToken}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            displayName: fullName.trim(),
            photoURL: profileUrl.trim()
          })
        }
      );

      if (!response.ok) {
        throw new Error('Failed to update remote profile database endpoint.');
      }

      alert("Profile data saved successfully!");
      onUpdateSuccess(); 
    } catch (err) {
      setError(err.message || 'Failed to sync modifications with the API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh', fontFamily: 'sans-serif' }}>
      <form onSubmit={handleProfileUpdate} style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '5px', color: '#333' }}>Contact Details</h2>
        <p style={{ fontSize: '13px', color: '#666', marginBottom: '20px' }}>Please update your default system account settings below.</p>
        
        <FormError message={error} />

        <InputField label="Full Name" id="fullName" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" required={true} />
        <InputField label="Profile Photo URL" id="profileUrl" type="url" value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} placeholder="https://example.com" required={true} />

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <SubmitButton isLoading={loading} isDisabled={loading} text="Update" loadingText="Updating..." />
          <button type="button" onClick={onCancel} style={{ padding: '10px 15px', border: '1px solid #ccc', background: '#fff', color: '#333', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileCompletionView;
