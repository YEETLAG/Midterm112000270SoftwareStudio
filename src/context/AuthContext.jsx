import { createContext, useState, useEffect, useContext } from 'react';
import { auth, db } from '../firebaseConfig';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { setDoc, doc, getDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signup = async (email, password) => {
    try {
      setError(null);
      const res = await createUserWithEmailAndPassword(auth, email, password);
      console.log('User created:', res.user.uid);
      
      // Save user info to Firestore
      try {
        await setDoc(doc(db, 'users', res.user.uid), {
          uid: res.user.uid,
          email: email,
          createdAt: new Date(),
          username: email.split('@')[0], // Default username from email
        });
        console.log('User saved to Firestore');
      } catch (firestoreErr) {
        console.error('Firestore error:', firestoreErr);
        alert('Warning: User created but profile save failed: ' + firestoreErr.message);
      }
      
      return res.user;
    } catch (err) {
      setError(err.message);
      console.error('Signup error:', err);
      throw err;
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const res = await signInWithEmailAndPassword(auth, email, password);
      console.log('User logged in:', res.user.uid);
      
      // Ensure user exists in Firestore (for legacy accounts)
      try {
        const userRef = doc(db, 'users', res.user.uid);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) {
          console.log('User not in Firestore, creating profile...');
          await setDoc(userRef, {
            uid: res.user.uid,
            email: email,
            createdAt: new Date(),
            username: email.split('@')[0],
          });
          console.log('User profile created');
        }
      } catch (firestoreErr) {
        console.error('Firestore error during login:', firestoreErr);
      }
      
      return res.user;
    } catch (err) {
      setError(err.message);
      console.error('Login error:', err);
      throw err;
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
