import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebaseConfig';

import LoginView from './views/LoginView';
import SignupView from './views/SignupView';
import ForgotPasswordView from './components/ForgetPasswordView'; 
import DashboardView from './views/DashboardView';
import ProfileCompletionView from './components/ProfileCompletionView';

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('login'); 
  const [isProfileComplete, setIsProfileComplete] = useState(false);

  
  const FIREBASE_DB_URL = "https://expensetracker-ebac4-default-rtdb.firebaseio.com/"

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        try {
          const idToken = await currentUser.getIdToken();
          
          
          const response = await fetch(
            `${FIREBASE_DB_URL}/users/${currentUser.uid}.json?auth=${idToken}`
          );
          
          if (response.ok) {
            const data = await response.json();
            if (data && data.displayName && data.photoURL) {
              setIsProfileComplete(true);
            } else {
              setIsProfileComplete(false);
            }
          } else {
            setIsProfileComplete(!!currentUser.displayName && !!currentUser.photoURL);
          }
        } catch (error) {
          console.error("Error confirming profile state on refresh:", error);
          setIsProfileComplete(!!currentUser.displayName && !!currentUser.photoURL);
        }

        setCurrentView('dashboard');
      } else {
        setUser(null);
        
        if (currentView !== 'forgotPassword' && currentView !== 'signup') {
          setCurrentView('login');
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [currentView]);

  const handleRefreshProfile = async () => {
    if (auth.currentUser) {
      try {
        const idToken = await auth.currentUser.getIdToken();
        const response = await fetch(
          `${FIREBASE_DB_URL}/users/${auth.currentUser.uid}.json?auth=${idToken}`
        );
        const data = await response.json();
        
        if (data && data.displayName && data.photoURL) {
          setIsProfileComplete(true);
        } else {
          setIsProfileComplete(!!auth.currentUser.displayName && !!auth.currentUser.photoURL);
        }
      } catch (e) {
        setIsProfileComplete(!!auth.currentUser.displayName && !!auth.currentUser.photoURL);
      }
    }
    setCurrentView('dashboard');
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '20%', fontFamily: 'sans-serif' }}><h3>Loading app state...</h3></div>;
  }

  return (
    <div>
      {!user ? (
        <>
          {currentView === 'login' && <LoginView toggleView={setCurrentView} onLoginSuccess={() => {}} />}
          {currentView === 'signup' && <SignupView toggleView={setCurrentView} />}
          
          {currentView === 'forgotPassword' && <ForgotPasswordView toggleView={setCurrentView} />}
        </>
      ) : (
        <>
          {currentView === 'dashboard' && (
            <DashboardView 
              onLogout={() => signOut(auth)}
              isProfileComplete={isProfileComplete}
              onCompleteProfileClick={() => setCurrentView('edit-profile')} 
            />
          )}
          {currentView === 'edit-profile' && (
            <ProfileCompletionView 
              onUpdateSuccess={handleRefreshProfile}
              onCancel={() => setCurrentView('dashboard')}
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
