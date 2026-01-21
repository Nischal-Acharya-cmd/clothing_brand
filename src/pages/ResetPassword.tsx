import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) setMessage('Missing token');
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`/api/auth/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const body = await res.json().catch(() => ({} as any));
      if (!res.ok) {
        setMessage(body.error || 'Reset failed');
        return;
      }
      setMessage('Password updated. Please sign in.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err: any) {
      setMessage(err.message || 'Network error');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-md">
          <h1 className="font-serif text-2xl mb-6">Set New Password</h1>
          {message && <div className="mb-4 p-3 bg-secondary/50 text-sm">{message}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground">New password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-2 p-3 border border-border bg-transparent" />
            </div>
            <button className="luxury-button-filled w-full">Set Password</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResetPassword;
