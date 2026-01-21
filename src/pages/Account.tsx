import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const Account = () => {
  const { user, updateProfile, isLoading, logout } = useAuth() as any;
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) setForm({ name: user.name || '', email: user.email || '', password: '' });
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    const { name, email, password } = form;
    const result = await updateProfile({ name, email, password: password || undefined });
    if (result.success) {
      setMessage('Profile updated');
      setForm((s) => ({ ...s, password: '' }));
    } else {
      setMessage(result.error || 'Update failed');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 pb-16 text-center">
          <h1 className="font-serif text-3xl mb-4">Not signed in</h1>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-lg">
          <h1 className="font-serif text-2xl mb-6">Your Profile</h1>

          {message && <div className="mb-4 p-3 bg-secondary/50 text-sm">{message}</div>}

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground">Full name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-2 p-3 border border-border bg-transparent"
              />
            </div>

            <div>
              <label className="text-xs text-muted-foreground">Email</label>
              <input
                value={form.email}
                readOnly
                className="w-full mt-2 p-3 border border-border bg-muted/5 text-muted-foreground cursor-not-allowed"
              />
            </div>

            <div>
              <label className="text-xs text-muted-foreground">New password (leave blank to keep)</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full mt-2 p-3 border border-border bg-transparent"
              />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="luxury-button-filled flex-1" disabled={isLoading}>
                Save Changes
              </button>
              <button type="button" onClick={() => logout()} className="luxury-button">
                Logout
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Account;
