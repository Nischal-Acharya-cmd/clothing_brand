import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { categories, Product } from '@/data/products';
import { apiClient } from '@/services/api';
import {
  LayoutDashboard,
  Package,
  Tags,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  ShoppingBag,
  DollarSign,
} from 'lucide-react';

type ApiProduct = Product & { _id?: string; sku?: string };

type FormState = {
  name: string;
  price: string;
  category: string;
  description: string;
  imageFile: File | null;
};

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] =
    useState<'dashboard' | 'products' | 'categories'>('dashboard');
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    price: '',
    category: '',
    description: '',
    imageFile: null,
  });

  useEffect(() => {
    if (!isAuthenticated) return;
    if (!user?.isAdmin) return;
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await apiClient.get<ApiProduct[]>('/products');
      const normalized = data.map((p) => ({
        ...p,
        id: p._id ? String(p._id) : p.id || p.sku,
      }));
      setProducts(normalized);
    } catch (err) {
      console.error('Failed to fetch products', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    navigate('/login', { state: { from: '/admin' } });
    return null;
  }

  if (isAuthenticated && !user?.isAdmin) {
    navigate('/');
    return null;
  }

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      icon: Package,
      change: products.length ? `+${Math.min(50, products.length)}%` : '+0%',
    },
    { label: 'Categories', value: categories.length, icon: Tags, change: '+2' },
    {
      label: 'Total Revenue',
      value: `$${products.reduce((s, p) => s + Number((p as any).price || 0), 0).toLocaleString()}`,
      icon: DollarSign,
      change: '+18%',
    },
    { label: 'Orders', value: '1,247', icon: ShoppingBag, change: '+23%' },
  ];

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    try {
      await apiClient.delete(`/products/${id}`);
      setProducts((p) => p.filter((item) => String(item._id || item.id) !== String(id)));
    } catch (err) {
      console.error('Delete failed', err);
      alert('Delete failed');
    }
  };

  const handleAddClick = () => setShowAddForm(true);

  const submitAddForm = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      setLoading(true);
      let imageUrl = '';
      if (form.imageFile) {
        const fd = new FormData();
        fd.append('file', form.imageFile);
        const res = await fetch('/api/uploads', { method: 'POST', body: fd });
        const body = await res.json();
        if (!res.ok) throw new Error(body.error || 'Upload failed');
        imageUrl = body.url;
      }

      const payload = {
        name: form.name,
        price: Number(form.price || 0),
        category: form.category || 'accessories',
        image: imageUrl,
        description: form.description,
      };
      const created = await apiClient.post<ApiProduct>('/products', payload);
      const withId = { ...created, id: created._id ? String(created._id) : created.id || created.sku };
      setProducts((p) => [withId, ...p]);
      setShowAddForm(false);
      setForm({ name: '', price: '', category: '', description: '', imageFile: null });
    } catch (err: any) {
      console.error('Create failed', err);
      alert('Create failed: ' + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (product: ApiProduct) => {
    const name = prompt('Name', product.name) || product.name;
    const priceStr = prompt('Price', String(product.price)) || String(product.price);
    const price = Number(priceStr);
    const category = prompt('Category', product.category) || product.category;
    try {
      const updated = await apiClient.put<ApiProduct>(`/products/${product._id || product.id}`, {
        name,
        price,
        category,
      });
      const normalized = { ...updated, id: updated._id ? String(updated._id) : updated.id || updated.sku };
      setProducts((p) =>
        p.map((item) =>
          String(item._id || item.id) === String(normalized._id || normalized.id) ? normalized : item
        )
      );
    } catch (err) {
      console.error('Update failed', err);
      alert('Update failed');
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="w-64 bg-card border-r border-border p-6 hidden lg:flex flex-col">
        <a href="/" className="font-serif text-xl tracking-[0.15em] mb-10">
          MAISON
        </a>
        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'categories', label: 'Categories', icon: Tags },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                activeTab === item.id
                  ? 'bg-secondary text-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">{user?.email}</p>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-10 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-3xl mb-8">
            {activeTab === 'dashboard' && 'Dashboard'}
            {activeTab === 'products' && 'Products'}
            {activeTab === 'categories' && 'Categories'}
          </h1>

          {activeTab === 'dashboard' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-card border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon size={24} className="text-muted-foreground" />
                    <span className="text-xs text-green-600 bg-green-50 px-2 py-1">{stat.change}</span>
                  </div>
                  <p className="font-serif text-2xl mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'products' && (
            <>
              <div className="flex justify-between items-center mb-6">
                <p className="text-muted-foreground">{products.length} products</p>
                <button onClick={handleAddClick} className="luxury-button flex items-center gap-2">
                  <Plus size={16} /> Add Product
                </button>
              </div>

              {showAddForm && (
                <div className="bg-card border border-border p-6 mb-4">
                  <form onSubmit={submitAddForm} className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs">Name</label>
                      <input
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full border p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs">Price</label>
                      <input
                        value={form.price}
                        onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                        className="w-full border p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs">Category</label>
                      <input
                        value={form.category}
                        onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                        className="w-full border p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs">Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setForm((f) => ({ ...f, imageFile: e.target.files ? e.target.files[0] : null }))
                        }
                        className="w-full"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs">Description</label>
                      <textarea
                        value={form.description}
                        onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                        className="w-full border p-2"
                      />
                    </div>
                    <div className="col-span-2 flex gap-2 justify-end">
                      <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2">
                        Cancel
                      </button>
                      <button type="submit" className="px-4 py-2 bg-primary text-white">
                        {loading ? 'Saving...' : 'Save'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="bg-card border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-secondary">
                    <tr>
                      <th className="text-left text-xs tracking-wider uppercase p-4">Product</th>
                      <th className="text-left text-xs tracking-wider uppercase p-4">Category</th>
                      <th className="text-left text-xs tracking-wider uppercase p-4">Price</th>
                      <th className="text-right text-xs tracking-wider uppercase p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(loading ? [] : products).slice(0, 200).map((product) => (
                      <tr key={product.id || product._id} className="border-t border-border">
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-12 h-16 bg-secondary">
                            <img src={product.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <span className="text-sm">{product.name}</span>
                        </td>
                        <td className="p-4 text-sm capitalize">{product.category}</td>
                        <td className="p-4 text-sm">${Number(product.price).toLocaleString()}</td>
                        <td className="p-4 text-right">
                          <button onClick={() => handleEdit(product)} className="p-2 hover:bg-secondary">
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id || product.id)}
                            className="p-2 hover:bg-secondary text-destructive"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'categories' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <div key={cat.id} className="bg-card border border-border p-6">
                  <h3 className="font-serif text-lg mb-2">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {products.filter((p) => p.category === cat.slug).length} products
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
