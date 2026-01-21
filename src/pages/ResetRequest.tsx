import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const ResetRequest = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`/api/auth/forgot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const body = await res.json().catch(() => ({} as any));
      if (!res.ok) {
        setMessage(body.error || 'Request failed');
        return;
      }
      setMessage('If that email exists we sent a reset link. (In dev the link is shown below)');
      if (body.resetUrl) setLink(body.resetUrl);
    } catch (err: any) {
      setMessage(err.message || 'Network error');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-md">
          <h1 className="font-serif text-2xl mb-6">Reset Password</h1>
          {message && <div className="mb-4 p-3 bg-secondary/50 text-sm">{message}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-2 p-3 border border-border bg-transparent" />
            </div>
            <button className="luxury-button-filled w-full">Send Reset Link</button>
          </form>

          {link && (
            <div className="mt-6 p-3 bg-muted/5 text-sm">
              <p>Dev reset link (click to open):</p>
              <a href={link} className="text-foreground underline break-all">{link}</a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResetRequest;
