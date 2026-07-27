import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebaseConfig';

import LoginView from './views/LoginView';
import SignupView from './views/SignupView';
import DashboardView from './views/DashboardView';
import ProfileCompletionView from './components/ProfileCompletionView';

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('login'); 
  const [isProfileComplete, setIsProfileComplete] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        try {
          
          const idToken = await currentUser.getIdToken();
          
        
          const response = await fetch(
            `https://firebaseio.com{currentUser.uid}.json?auth=AIzaSyCbIQIMC1ofR4zskI4qdRDwir8X-r_PfKw`
            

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
        setCurrentView('login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleRefreshProfile = async () => {
    if (auth.currentUser) {
      try {
        const idToken = await auth.currentUser.getIdToken();
        const response = await fetch(
          `https://firebaseio.com{auth.currentUser.uid}.json?auth=AIzaSyCbIQIMC1ofR4zskI4qdRDwir8X-r_PfKw`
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
