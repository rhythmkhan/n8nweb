import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

const LogoutPage: React.FC = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const run = async () => {
      await signOut();
      navigate('/sign-in', { replace: true });
    };
    run();
  }, [navigate, signOut]);

  return (
    <div className="min-h-[70vh] px-4 pb-12 pt-10 sm:px-6 md:pb-14 md:pt-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-3 text-center">
        <h1 className="text-2xl font-semibold text-text-primary">Signing you out...</h1>
        <p className="text-sm text-text-secondary">We are ending your session now.</p>
      </div>
    </div>
  );
};

export default LogoutPage;
