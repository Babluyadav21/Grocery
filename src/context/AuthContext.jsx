import { createContext, useContext, useEffect, useRef, useState } from 'react';
import LoginModal from '../components/auth/LoginModal';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('harvest-user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const pendingAction = useRef(null);

  useEffect(() => {
    if (user) localStorage.setItem('harvest-user', JSON.stringify(user));
    else localStorage.removeItem('harvest-user');
  }, [user]);

  // Call with an action to run only once the user is authenticated (or has
  // chosen to continue as a guest). If already logged in, runs immediately.
  // Otherwise opens the login modal and resumes the action right after.
  const requireAuth = (action) => {
    if (user || isGuest) {
      action?.();
      return true;
    }
    pendingAction.current = action || null;
    setModalOpen(true);
    return false;
  };

  const login = (profile) => {
    setUser(profile);
    setIsGuest(false);
    setModalOpen(false);
    const action = pendingAction.current;
    pendingAction.current = null;
    if (action) setTimeout(action, 0);
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    setModalOpen(false);
    const action = pendingAction.current;
    pendingAction.current = null;
    if (action) setTimeout(action, 0);
  };

  const logout = () => {
    setUser(null);
    setIsGuest(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user || isGuest,
        isGuest,
        login,
        logout,
        continueAsGuest,
        requireAuth,
        modalOpen,
        setModalOpen,
      }}
    >
      {children}
      <LoginModal />
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
