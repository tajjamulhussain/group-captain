import { useContext } from 'react';
import { AuthContext } from '@src/contexts/auth/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) throw new Error('Expected to be wrapped in a Auth Provider');

  return context;
};
