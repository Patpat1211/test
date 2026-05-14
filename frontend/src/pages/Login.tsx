import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              theme: string;
              size: string;
              text: string;
              shape: string;
              width?: number;
            }
          ) => void;
        };
      };
    };
  }
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const googleButtonRef = useRef<HTMLDivElement | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const isGoogleConfigured = Boolean(googleClientId && googleClientId !== 'your-google-client-id');

  useEffect(() => {
    if (!isGoogleConfigured || !googleButtonRef.current) {
      return;
    }

    let isMounted = true;

    const initializeGoogleLogin = () => {
      if (!isMounted || !googleButtonRef.current || !window.google?.accounts?.id) {
        return;
      }

      googleButtonRef.current.innerHTML = '';
      setError((currentError) =>
        currentError === 'Google SDK could not be loaded.' ? '' : currentError
      );

      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          try {
            const apiResponse = await api.post('/api/auth/google', {
              credential: response.credential,
            });
            login(apiResponse.data.access_token);
            navigate('/admin/dashboard');
          } catch (err: any) {
            setError(err.response?.data?.detail || 'Google login failed');
          }
        },
      });

      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        width: googleButtonRef.current.offsetWidth || 360,
      });
    };

    const handleScriptError = () => {
      if (isMounted) {
        setError('Google SDK could not be loaded.');
      }
    };

    if (window.google?.accounts?.id) {
      initializeGoogleLogin();
      return () => {
        isMounted = false;
      };
    }

    let script = document.getElementById('google-identity-services') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'google-identity-services';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    script.addEventListener('load', initializeGoogleLogin);
    script.addEventListener('error', handleScriptError);

    return () => {
      isMounted = false;
      script?.removeEventListener('load', initializeGoogleLogin);
      script?.removeEventListener('error', handleScriptError);
    };
  }, [googleClientId, isGoogleConfigured, login, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post('/api/auth/login', { email, password });
      login(response.data.access_token);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed');
    }
  };

  const handleGoogleLogin = async () => {
    setError('Set VITE_GOOGLE_CLIENT_ID in frontend and GOOGLE_CLIENT_ID in backend to enable Google login.');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg w-full max-w-md">
        <h3 className="text-2xl font-bold text-center text-gray-800">Login</h3>
        <form onSubmit={handleSubmit} className="mt-4">
          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="w-full px-6 py-2 mt-6 text-white bg-blue-600 rounded-lg hover:bg-blue-900" type="submit">
            Login
          </button>
        </form>
        <div className="mt-4">
          {isGoogleConfigured ? (
            <div ref={googleButtonRef} className="w-full" />
          ) : (
            <button
              onClick={handleGoogleLogin}
              className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md bg-white text-gray-700 hover:bg-gray-50"
            >
              Continue with Google
            </button>
          )}
        </div>
        <div className="mt-6 text-sm text-center text-gray-500">
          Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
        </div>
      </div>
    </div>
  );
}
